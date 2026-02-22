#!/bin/bash
trap "kill 0" EXIT

echo "Starting Deedify..."

cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 &

cd ../deedify-webapp
npm run dev &

wait

#!/bin/bash

# Get the directory where the script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "======================================"
echo " Starting Deedify Full-Stack AI App..."
echo "======================================"

# Start Python API Backend in the background
echo "Starting Python Data Science Backend..."
cd "$DIR/backend"
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!

# Start React Frontend in the background
echo "Starting React WebApp..."
cd "$DIR/deedify-webapp"
npm run dev &
FRONTEND_PID=$!

echo "======================================"
echo "Servers are running successfully!"
echo "Frontend available at: http://localhost:3000"
echo "Backend  available at: http://localhost:8000"
echo ""
echo "WARNING: DO NOT CLOSE THIS WINDOW if you want the app to keep running."
echo "Press Ctrl+C or completely close this terminal window to stop both servers."
echo "======================================"

# Function to handle shutdown gracefully
cleanup() {
    echo ""
    echo "Stopping servers safely..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "Servers stopped. Goodbye!"
    exit 0
}

# Trap exit signals
trap cleanup SIGINT SIGTERM EXIT

# Wait in block to keep script running
wait
