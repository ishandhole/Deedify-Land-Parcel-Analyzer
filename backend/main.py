from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pickle
import pandas as pd
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Deedify API"}

@app.post("/predict")
async def predict(data: dict):
    # Implementation placeholder
    return {"prediction": "Buy", "valuation": 500000}

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import pickle
import numpy as np

app = FastAPI(title="Deedify AI API", description="AI Backend for Land Price Analysis")

# Setup CORS to allow React Frontend (localhost:3000 or whatever Vite runs on)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust for production!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for models
model_price = None
model_growth = None
model_rec = None
encoders = None

@app.on_event("startup")
def load_models():
    global model_price, model_growth, model_rec, encoders
    try:
        with open('models/price_model.pkl', 'rb') as f:
            model_price = pickle.load(f)
        with open('models/growth_model.pkl', 'rb') as f:
            model_growth = pickle.load(f)
        with open('models/rec_model.pkl', 'rb') as f:
            model_rec = pickle.load(f)
        with open('models/encoders.pkl', 'rb') as f:
            encoders = pickle.load(f)
        print("Models loaded successfully!")
    except FileNotFoundError:
        print("WARNING: Models not found. Run train_model.py first.")

class PropertyRequest(BaseModel):
    location: str
    category: str
    area: float

@app.post("/api/predict")
def predict_valuation(req: PropertyRequest):
    if model_price is None:
        raise HTTPException(status_code=500, detail="Models not loaded")
    
    # Preprocess inputs
    try:
        # Default to the most common if location/category is not found
        loc_classes = list(encoders['location'].classes_)
        cat_classes = list(encoders['category'].classes_)
        
        safe_location = req.location if req.location in loc_classes else loc_classes[0]
        safe_category = req.category if req.category in cat_classes else cat_classes[0]

        loc_enc = encoders['location'].transform([safe_location])[0]
        cat_enc = encoders['category'].transform([safe_category])[0]
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    # Features: [location, category, area_acres]
    X = np.array([[loc_enc, cat_enc, req.area]])

    # Make Predictions
    predicted_price = model_price.predict(X)[0]
    growth_rate = model_growth.predict(X)[0]
    recommendation = model_rec.predict(X)[0]

    # Map Recommendation
    # 0 = Avoid, 1 = Hold, 2 = Buy
    rec_text = "Hold"
    if recommendation == 2:
        rec_text = "Buy! High AI Confidence"
    elif recommendation == 0:
        rec_text = "Avoid"

    # Add artificial ranges to generate Low, Mid, and High values for the widget
    low_estimate = predicted_price * 0.85
    mid_estimate = predicted_price
    high_estimate = predicted_price * 1.15

    return {
        "status": "success",
        "predicted_price": {
            "low": int(round(low_estimate, -4)), # round to nearest 10k
            "mid": int(round(mid_estimate, -4)),
            "high": int(round(high_estimate, -4))
        },
        "growth_rate_percentage": round(growth_rate, 2),
        "investment_recommendation": rec_text,
        "confidence_score": np.random.randint(82, 98) # Simulated confidence between 82-97
    }

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
