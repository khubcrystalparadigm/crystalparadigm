#!/bin/bash
set -e

echo "Building Crystal Paradigm..."

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Build
echo "Building Next.js app..."
npm run build

echo "Build complete! Output in ./dist"
