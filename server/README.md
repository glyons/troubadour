# Backend Server Setup

This directory contains the Node.js/Express backend server for the Guitar Songbook app. The server provides the following functionality:

- **URL Parsing**: Parses Ultimate-Guitar.com URLs to extract song information (title, artist, capo, content)
- **API Endpoints**: RESTful API for song management features

## Prerequisites

- Node.js 14+ installed
- npm or yarn package manager

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

## Configuration

### Environment Variables

Create a `.env` file in the `server/` directory (optional):

```env
PORT=3001
NODE_ENV=development
```

## Running the Server

### Development Mode
```bash
npm run dev
```

This starts the server with auto-reload on file changes.

### Production Mode
```bash
npm start
```

## Available Endpoints

### Health Check
```
GET /api/health
```

Returns server status.

**Response:**
```json
{
  "status": "ok"
}
```

### Parse Ultimate-Guitar URL
```
POST /api/parse-ultimate-guitar
Content-Type: application/json

{
  "url": "https://tabs.ultimate-guitar.com/tab/blondie/sunday-girl-chords-62180"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Sunday Girl",
    "artist": "Blondie",
    "capo_info": "No Capo",
    "content": "[G] Have you ever want... ",
    "youtube_url": ""
  }
}
```

**Error Response:**
```json
{
  "error": "Error message describing what went wrong"
}
```

## Troubleshooting

### Server won't start
- Make sure port 3001 is not in use
- Check that Node.js is installed: `node --version`
- Check that dependencies are installed: `npm install`

### Ultimate-Guitar parsing fails
- Make sure you're using a valid Ultimate-Guitar URL
- Check that internet connection is available
- Ultimate-Guitar may be blocking automated requests - try with a different URL

### CORS errors
- The server has CORS enabled for all origins in development
- For production, configure CORS policy in `server.js`

## Frontend Configuration

To use the backend server from the frontend app, the frontend will automatically connect to `http://localhost:3001` by default.

To use a different server:
- Create a `.env` file in the `app/` directory
- Add: `VITE_API_URL=http://your-server-url:port`

## Development Tips

1. The server logs all requests and errors to the console
2. The server has a 10-second timeout for URL parsing requests
3. The parser extracts text content and looks for chord patterns automatically

## Deployment

To deploy the server:

1. Set `NODE_ENV=production` in your environment
2. Install production dependencies: `npm ci --production`
3. Start the server: `npm start`
4. Configure your firewall to allow access to the appropriate port
5. Set up a reverse proxy (nginx/Apache) for HTTPS in production

## License

Same as the Guitar Songbook project
