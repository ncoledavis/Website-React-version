#!/bin/bash

echo "==================================="
echo "  Nathaniel Cole Davis - Portfolio"
echo "==================================="
echo ""

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
  echo ""
fi

if [ ! -d "server/node_modules" ]; then
  echo "Installing server dependencies..."
  cd server && npm install && cd ..
  echo ""
fi

echo "Starting application..."
echo "  Frontend: http://localhost:5173"
echo "  API:      http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop."
echo ""

npm run dev
