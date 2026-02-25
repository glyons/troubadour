#!/bin/bash

# Start Jim's Guitar Songbook with Backend Server
# This script starts both the backend server and the frontend app

echo ""
echo "========================================"
echo "Jim's Guitar Songbook - Full Start"
echo "========================================"
echo ""
echo "Starting backend server and frontend app..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Start backend server in background
echo "Starting backend server on http://localhost:3001..."
cd server
npm install > /dev/null 2>&1
npm start &
BACKEND_PID=$!

# Wait a bit for server to start
sleep 2

# Start frontend app in background
echo "Starting frontend app on http://localhost:5173..."
cd ../app
npm install > /dev/null 2>&1
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Servers started!"
echo "========================================"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for either process to exit
wait
