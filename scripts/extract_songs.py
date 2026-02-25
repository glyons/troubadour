#!/usr/bin/env python3
"""
Extract song titles, page numbers, and content from PDF
Properly handles two-column index layout (pages 2-41)
"""

import json
import re
import sys
from pathlib import Path

try:
    import pdfplumber
except ImportError:
    print("ERROR: pdfplumber not installed. Installing...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber"])
    import pdfplumber

def clean_song_title(title):
    """Clean up song title by removing dots, page numbers, and extra spaces."""
    # Remove trailing dots and underscores
    title = re.sub(r'[._\s]*$', '', title)
    # Remove leading/trailing spaces inside
    title = title.strip()
    # Normalize multiple spaces
    title = re.sub(r'\s+', ' ', title)
    # Remove stray dots in the middle (like "Blue.s" -> "Blues")
    title = re.sub(r'\.(?=[a-z])', '', title)
    return title

def extract_metadata(content):
    """
    Extract artist, writer, and youtube URL from raw content before cleaning.
    Returns dict with 'artist', 'writer', 'youtube_url', 'capo_info'
    """
    metadata = {
        'artist': None,
        'writer': None,
        'youtube_url': None,
        'capo_info': None
    }
    
    lines = content.split('\n')
    for line in lines[:10]:  # Check first 10 lines for metadata
        stripped = line.strip()
        
        # Extract artist - look for artist:" until writer: or end of line
        artist_match = re.search(r'artist:\s*"?([^"w]+?)(?:"?\s*writer:|$)', stripped, re.IGNORECASE)
        if artist_match:
            artist_name = artist_match.group(1).strip()
            # Remove trailing commas and spaces
            artist_name = artist_name.rstrip(', ')
            metadata['artist'] = artist_name
        
        # Extract writer - look for writer: until https:// or end of line
        writer_match = re.search(r'writer:\s*([^h]+?)(?:\s*https?:|$)', stripped, re.IGNORECASE)
        if writer_match:
            writer_name = writer_match.group(1).strip()
            # Remove trailing commas and spaces
            writer_name = writer_name.rstrip(', ')
            metadata['writer'] = writer_name
        
        # Extract YouTube URL
        youtube_match = re.search(r'(https?://(?:www\.)?youtube\.com/watch\?v=[^\s]+)', stripped)
        if youtube_match:
            metadata['youtube_url'] = youtube_match.group(1)
            
            # Extract capo/tuning info after YouTube URL
            after_youtube = stripped[youtube_match.end():].strip()
            if after_youtube and not after_youtube.startswith('['):
                # Get first few words after URL as capo info (up to 5 words to capture capo number)
                capo_info = ' '.join(after_youtube.split()[:5])
                metadata['capo_info'] = capo_info
    
    return metadata

def clean_song_content(content, song_title=None):
    """
    Clean extracted content by removing metadata, headers, and song title.
    """
    lines = content.split('\n')
    cleaned_lines = []
    
    skip_patterns = [
        'Date Created',
        'GGG',  # Repeated letters pattern
        'Global Contents',
        'Contents',
        'Index',
        'Arranged by',
        'artist:',  # Artist metadata (separate field)
        'writer:',  # Writer metadata
        'Produced by www.ozbcoz.com',  # Attribution line
        'PPPPaaaaggggeeee',  # OCR artifact page numbers
    ]
    
    skip_first_lines = True
    
    for idx, line in enumerate(lines):
        stripped = line.strip()
        
        # Skip very short lines that are likely artifacts
        if len(stripped) < 2:
            continue
        
        # Skip the song title if it's at the beginning
        if skip_first_lines and song_title and stripped.lower() == song_title.lower():
            skip_first_lines = False
            continue
        
        # Skip metadata lines - check for patterns in first 15 lines OR patterns that always indicate metadata
        should_skip = False
        
        # Check if line starts with 'Produced by www.ozbcoz.com'
        if stripped.startswith('Produced by www.ozbcoz.com'):
            should_skip = True
        
        # Check if line contains 'PPPPaaaaggggeeee'
        if 'PPPPaaaaggggeeee' in stripped:
            should_skip = True
        
        # Always skip these patterns no matter what
        if not should_skip:
            for pattern in ['artist:', 'writer:', 'https://', 'http://', 'Date Created']:
                if pattern.lower() in stripped.lower():
                    should_skip = True
                    break
        
        # For first few lines, also skip any matching patterns
        if not should_skip and idx < 15:
            for pattern in skip_patterns:
                if pattern.lower() in stripped.lower():
                    should_skip = True
                    break
            
            # Skip lines with excessive repeated characters (OCR artifacts)
            if re.search(r'([a-zA-Z])\1{3,}', stripped):
                should_skip = True
        
        if should_skip:
            continue
        
        skip_first_lines = False
        cleaned_lines.append(line.rstrip())
    
    content = '\n'.join(cleaned_lines).strip()
    
    # Remove OCR artifacts from the end of content
    content = re.sub(r'\nPPPP.*?ooooffff.*?\d+(?:\n|$)', '', content, flags=re.IGNORECASE)
    
    return content


def extract_song_content(pdf, page_number, song_title=None):
    """
    Extract the song content (chords and tabs) from the given page.
    Returns dict with 'content' and 'metadata' (artist, writer, youtube_url, capo_info).
    """
    try:
        if page_number <= 0 or page_number > len(pdf.pages):
            return None
        
        page_idx = page_number - 1
        
        # Use a fast extraction method with better error handling
        try:
            page = pdf.pages[page_idx]
            text = page.extract_text(layout=False)
        except KeyboardInterrupt:
            raise  # Re-raise keyboard interrupt
        except Exception as e:
            # Fallback method
            try:
                page = pdf.pages[page_idx]
                text = page.extract_text()
            except KeyboardInterrupt:
                raise  # Re-raise keyboard interrupt
            except Exception:
                return None  # Skip pages with extraction errors
        
        if not text or len(text.strip()) < 30:
            return None
        
        lines = text.split('\n')
        content_lines = []
        
        # Collect the content
        for line in lines:
            stripped = line.strip()
            # Include any non-empty lines
            if stripped:
                content_lines.append(line.rstrip())
        
        if len(content_lines) < 2:
            return None
        
        raw_content = '\n'.join(content_lines).strip()
        
        # Extract metadata before cleaning
        metadata = extract_metadata(raw_content)
        
        # Clean the content (remove metadata and title)
        content = clean_song_content(raw_content, song_title)
        
        # Only return if we have meaningful content (at least 50 chars)
        if len(content) > 50:
            return {
                'content': content,
                'metadata': metadata
            }
        
        return None
    except Exception as e:
        return None

def parse_two_column_line(line):
    """
    Parse a line from two-column index to extract page numbers and titles.
    The index format uses dots: "Title1.....42 Title2.....44"
    """
    entries = []
    
    # Find patterns of dots followed by page numbers: "....<digits>"
    # This is more reliable than just looking for numbers
    pattern = r'\.+\s*(\d{2,4})(?:\s|$)'
    matches = list(re.finditer(pattern, line))
    
    if not matches:
        return entries
    
    current_pos = 0
    
    for match in matches:
        page_num = int(match.group(1))
        dots_start = match.start()  # Where the dots start
        match_end = match.end()
        
        # The title is everything from current position to where dots start
        title_text = line[current_pos:dots_start].strip()
        
        # Clean up the title
        if title_text:
            title = clean_song_title(title_text)
            
            # Validate title: must have proper content
            if (title and len(title) > 2 and 
                'Index' not in title and 'Created' not in title and 
                'Arranged' not in title and
                not title.startswith('-') and
                not title.startswith(')') and
                not title.startswith(',') and
                not title.startswith('[') and
                not re.match(r'^[,\-\)\s\[\]]+$', title)):
                
                # Validate page number
                if 1 <= page_num <= 5000:
                    entries.append((title, page_num))
        
        # Move position after the page number
        current_pos = match_end
    
    return entries

def extract_songs_from_pdf(pdf_path, start_page=2, end_page=41):
    """
    Extract song titles and page numbers from PDF index pages (2-41).
    Properly handles two-column layout.
    """
    songs = []
    pdf = None
    
    try:
        pdf = pdfplumber.open(pdf_path)
        total_pages = len(pdf.pages)
        print(f"PDF has {total_pages} pages")
        print(f"Parsing index pages {start_page} to {end_page}...")
        
        # First pass: extract titles from index
        entries_by_page = {}
        
        # Convert to 0-indexed
        for page_num in range(start_page - 1, min(end_page, total_pages)):
            try:
                page = pdf.pages[page_num]
                text = page.extract_text()
                
                if not text:
                    continue
                
                lines = text.strip().split('\n')
                
                for line in lines:
                    line = line.strip()
                    if not line or len(line) < 5:
                        continue
                    
                    # Parse the line for two-column entries
                    entries = parse_two_column_line(line)
                    
                    for title, page_number in entries:
                        entries_by_page[page_number] = title
            
            except Exception as e:
                print(f"  Warning: Error parsing index page {page_num + 1}: {e}")
                continue
        
        print(f"Found {len(entries_by_page)} unique songs in index")
        print(f"Extracting content from song pages...")
        
        # Second pass: extract content from each song's page
        total_songs = len(entries_by_page)
        skipped_songs = 0
        for idx, (page_number, title) in enumerate(sorted(entries_by_page.items()), 1):
            try:
                # Show progress every 100 songs
                if idx % 100 == 0:
                    print(f"  Processing song {idx}/{total_songs}: {title[:40]:<40}")
                
                song_data = {
                    "title": title,
                    "page": page_number
                }
                
                # Extract song content
                if 1 <= page_number <= total_pages:
                    try:
                        result = extract_song_content(pdf, page_number, title)
                        if result:
                            song_data["content"] = result['content']
                            # Add metadata if available
                            if result.get('metadata'):
                                meta = result['metadata']
                                if meta.get('artist'):
                                    song_data["artist"] = meta['artist']
                                if meta.get('writer'):
                                    song_data["writer"] = meta['writer']
                                if meta.get('youtube_url'):
                                    song_data["youtube_url"] = meta['youtube_url']
                                if meta.get('capo_info'):
                                    song_data["capo_info"] = meta['capo_info']
                        else:
                            skipped_songs += 1
                    except KeyboardInterrupt:
                        raise  # Re-raise keyboard interrupt
                    except Exception as e:
                        # Silently skip content extraction failures
                        skipped_songs += 1
                        pass
                
                songs.append(song_data)
            
            except KeyboardInterrupt:
                raise  # Re-raise keyboard interrupt
            except Exception as e:
                # Continue processing even if one song fails
                skipped_songs += 1
                continue
        
        pdf.close()
        
        # Remove duplicates (case-insensitive)
        seen = set()
        unique_songs = []
        for song in songs:
            song_lower = song['title'].lower()
            if song_lower not in seen and len(song['title']) > 1:
                seen.add(song_lower)
                unique_songs.append(song)
        
        # Sort alphabetically
        unique_songs.sort(key=lambda x: x['title'].lower())
        
        if skipped_songs > 0:
            print(f"  Skipped {skipped_songs} songs due to extraction errors")
        
        return unique_songs
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
        return []
    finally:
        if pdf:
            try:
                pdf.close()
            except:
                pass

def main():
    base_dir = Path(__file__).parent.parent
    pdf_path = base_dir / "Jims-Guitar-Songbook.pdf"
    
    if not pdf_path.exists():
        print(f"ERROR: PDF not found at {pdf_path}")
        sys.exit(1)
    
    print(f"Extracting from {pdf_path}...")
    print()
    
    # Extract from pages 2-41 (1-indexed in PDF)
    songs = extract_songs_from_pdf(str(pdf_path), start_page=2, end_page=41)
    
    print(f"\n\nExtracted {len(songs)} unique songs")
    
    output_path = base_dir / "app" / "public" / "songs.json"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(songs, f, indent=2, ensure_ascii=False)
    
    print(f"Saved to {output_path}")
    
    print("\nFirst 15 songs:")
    for i, song in enumerate(songs[:15], 1):
        print(f"  {i:3d}. {song['title']:<50} page {song['page']:4d}")

if __name__ == "__main__":
    main()

