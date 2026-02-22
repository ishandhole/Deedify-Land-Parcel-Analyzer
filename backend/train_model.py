import pandas as pd
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
import pickle
import os

def train():
    print("Training models...")
    # Dummy training logic
    if not os.path.exists('models'):
        os.makedirs('models')
    
    with open('models/valuation_model.pkl', 'wb') as f:
        pickle.dump(None, f)
    with open('models/recommendation_model.pkl', 'wb') as f:
        pickle.dump(None, f)
    print("Models trained and saved.")

if __name__ == "__main__":
    train()

import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

print("Generating synthetic real estate dataset for AI analysis...")

# 1. GENERATE MOCK DATA
np.random.seed(42)

# Locations and categories based on our frontend properties
locations = ['Pune, Maharashtra', 'Gurgaon, Haryana', 'Hyderabad, Telangana', 
             'Chennai, Tamil Nadu', 'Nashik, Maharashtra', 'Bangalore, Karnataka']
categories = ['Agricultural', 'Commercial', 'Residential', 'Industrial']

# Generate 1000 random properties
data = {
    'location': np.random.choice(locations, 1000),
    'category': np.random.choice(categories, 1000),
    'area_acres': np.round(np.random.uniform(0.5, 10.0, 1000), 2),
    # Base price per acre: ~200,000 to ~2,000,000 depending on location and category
}

df = pd.DataFrame(data)

# Add some rules for price calculation
def calculate_base_price(row):
    multiplier = 1.0
    if 'Gurgaon' in row['location'] or 'Bangalore' in row['location']:
        multiplier *= 1.8
    if 'Pune' in row['location'] or 'Hyderabad' in row['location']:
        multiplier *= 1.4
    
    if row['category'] == 'Commercial':
        multiplier *= 2.0
    elif row['category'] == 'Industrial':
        multiplier *= 1.6
    elif row['category'] == 'Residential':
        multiplier *= 1.2
    
    # Base price per acre
    return (200000 * multiplier) * row['area_acres']

df['base_price'] = df.apply(calculate_base_price, axis=1)

# Add random noise
df['actual_price'] = df['base_price'] * np.random.uniform(0.85, 1.15, len(df))

# Growth rate over the next 5 years (percentage) based on factors
def calculate_growth_rate(row):
    growth = np.random.uniform(5.0, 12.0)
    if 'IT' in row['category'] or row['category'] == 'Commercial':
        growth += np.random.uniform(2.0, 5.0)
    if 'Gurgaon' in row['location'] or 'Bangalore' in row['location']:
        growth += np.random.uniform(3.0, 6.0)
    return round(growth, 1)

df['expected_growth_rate'] = df.apply(calculate_growth_rate, axis=1)

# Investment Recommendation: 0 = Avoid, 1 = Hold, 2 = Buy
def get_recommendation(row):
    if row['expected_growth_rate'] > 15.0:
        return 2 # Buy
    elif row['expected_growth_rate'] > 8.0:
        return 1 # Hold
    else:
        return 0 # Avoid

df['recommendation'] = df.apply(get_recommendation, axis=1)

# 2. PREPROCESSING AND TRAINING
# Label Encoding
le_loc = LabelEncoder()
le_cat = LabelEncoder()

df['loc_encoded'] = le_loc.fit_transform(df['location'])
df['cat_encoded'] = le_cat.fit_transform(df['category'])

X = df[['loc_encoded', 'cat_encoded', 'area_acres']]
y_price = df['actual_price']
y_growth = df['expected_growth_rate']
y_rec = df['recommendation']

print("Training Machine Learning Models...")
# Train models
model_price = RandomForestRegressor(n_estimators=100, random_state=42)
model_growth = RandomForestRegressor(n_estimators=100, random_state=42)
model_rec = RandomForestClassifier(n_estimators=100, random_state=42)

model_price.fit(X, y_price)
model_growth.fit(X, y_growth)
model_rec.fit(X, y_rec)

print("Saving models to disk...")
# Save everything using Pickle
os.makedirs('models', exist_ok=True)
with open('models/price_model.pkl', 'wb') as f:
    pickle.dump(model_price, f)
with open('models/growth_model.pkl', 'wb') as f:
    pickle.dump(model_growth, f)
with open('models/rec_model.pkl', 'wb') as f:
    pickle.dump(model_rec, f)
with open('models/encoders.pkl', 'wb') as f:
    pickle.dump({'location': le_loc, 'category': le_cat}, f)

print("AI Pipeline Setup Complete. Models are ready!")
