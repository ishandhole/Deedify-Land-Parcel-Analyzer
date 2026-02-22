# 📍 Deedify: Land Parcel Analyzer

**Deedify** is an AI-powered real estate intelligence platform designed to provide instant valuation, growth predictions, and investment insights for land parcels. 

Using machine learning models (Scikit-Learn) and a modern high-performance stack, Deedify empowers investors, developers, and homeowners to make data-driven decisions on land acquisitions.

---

## 🚀 Key Features

- **AI Valuation:** Get instant low, mid, and high estimate valuations based on location, category, and area.
- **Growth Prediction:** Predict the annual growth rate of properties using historical data patterns.
- **Investment Recommendations:** Receive "Buy," "Hold," or "Avoid" signals powered by AI classification.
- **Modern Dashboard:** A sleek, responsive UI built with React and Tailwind CSS for a premium user experience.

---

## 🛠 Tech Stack

- **Backend:** Python (FastAPI), Scikit-Learn, NumPy, Pickle.
- **Frontend:** React (Vite), TypeScript, Tailwind CSS, Lucide Icons, Radix UI.
- **Automation:** Shell script (`.command`) for seamless cross-platform execution.

---

## 🏗 Setup & Installation

### Prerequisites
- Python 3.8+
- Node.js 18+
- npm or yarn

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Train the AI Models
Before running the app, ensure the models are trained:
```bash
python3 train_model.py
```
This generates the `.pkl` files in the `backend/models/` directory.

### 3. Frontend Setup
```bash
cd ../deedify-webapp
npm install
```

---

## 🚦 How to Start and Stop

### The Easy Way (One Command)
If you are on macOS or Linux, you can start both the backend and frontend simultaneously using the provided automation script:

1.  **Start:**
    ```bash
    ./run_deedify.command
    ```
    *If it doesn't run, give it permissions first:* `chmod +x run_deedify.command`

2.  **Stop:**
    Simply press **`Ctrl + C`** in your terminal or close the terminal window. The script will automatically kill both server processes.

---

### The Manual Way (Separate Terminals)

#### Start Backend
```bash
cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
*Accessible at: http://localhost:8000*

#### Start Frontend
```bash
cd deedify-webapp
npm run dev
```
*Accessible at: http://localhost:3000 (or the port shown in terminal)*

#### Stop Servers
Go to each terminal window and press **`Ctrl + C`**.

---

## 📂 Project Structure
```text
.
├── backend/                # FastAPI Python Backend
│   ├── models/             # Trained AI Models (.pkl)
│   ├── main.py             # API Entry Point
│   └── train_model.py      # ML Training Script
├── deedify-webapp/         # React Frontend (Vite)
│   ├── src/                # Components & Logic
│   └── package.json        # Frontend dependencies
└── run_deedify.command     # Automation Start/Stop Script
```

---

## ⚖️ License
This project is open-source. Feel free to use and modify it for your needs!
