import os
import json
import logging
from contextlib import asynccontextmanager
from typing import List, Optional

import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from PIL import Image
import io

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# PlantVillage dataset classes (38 classes)
PLANTVILLAGE_CLASSES = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy"
]

# Simplified class names for display
CLASS_DISPLAY_NAMES = {
    "Apple___Apple_scab": ("Apple", "Apple Scab"),
    "Apple___Black_rot": ("Apple", "Black Rot"),
    "Apple___Cedar_apple_rust": ("Apple", "Cedar Apple Rust"),
    "Apple___healthy": ("Apple", "Healthy"),
    "Blueberry___healthy": ("Blueberry", "Healthy"),
    "Cherry_(including_sour)___Powdery_mildew": ("Cherry", "Powdery Mildew"),
    "Cherry_(including_sour)___healthy": ("Cherry", "Healthy"),
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": ("Corn", "Cercospora Leaf Spot / Gray Leaf Spot"),
    "Corn_(maize)___Common_rust_": ("Corn", "Common Rust"),
    "Corn_(maize)___Northern_Leaf_Blight": ("Corn", "Northern Leaf Blight"),
    "Corn_(maize)___healthy": ("Corn", "Healthy"),
    "Grape___Black_rot": ("Grape", "Black Rot"),
    "Grape___Esca_(Black_Measles)": ("Grape", "Esca (Black Measles)"),
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": ("Grape", "Leaf Blight (Isariopsis Leaf Spot)"),
    "Grape___healthy": ("Grape", "Healthy"),
    "Orange___Haunglongbing_(Citrus_greening)": ("Orange", "Huanglongbing (Citrus Greening)"),
    "Peach___Bacterial_spot": ("Peach", "Bacterial Spot"),
    "Peach___healthy": ("Peach", "Healthy"),
    "Pepper,_bell___Bacterial_spot": ("Pepper (Bell)", "Bacterial Spot"),
    "Pepper,_bell___healthy": ("Pepper (Bell)", "Healthy"),
    "Potato___Early_blight": ("Potato", "Early Blight"),
    "Potato___Late_blight": ("Potato", "Late Blight"),
    "Potato___healthy": ("Potato", "Healthy"),
    "Raspberry___healthy": ("Raspberry", "Healthy"),
    "Soybean___healthy": ("Soybean", "Healthy"),
    "Squash___Powdery_mildew": ("Squash", "Powdery Mildew"),
    "Strawberry___Leaf_scorch": ("Strawberry", "Leaf Scorch"),
    "Strawberry___healthy": ("Strawberry", "Healthy"),
    "Tomato___Bacterial_spot": ("Tomato", "Bacterial Spot"),
    "Tomato___Early_blight": ("Tomato", "Early Blight"),
    "Tomato___Late_blight": ("Tomato", "Late Blight"),
    "Tomato___Leaf_Mold": ("Tomato", "Leaf Mold"),
    "Tomato___Septoria_leaf_spot": ("Tomato", "Septoria Leaf Spot"),
    "Tomato___Spider_mites Two-spotted_spider_mite": ("Tomato", "Spider Mites (Two-spotted Spider Mite)"),
    "Tomato___Target_Spot": ("Tomato", "Target Spot"),
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": ("Tomato", "Tomato Yellow Leaf Curl Virus"),
    "Tomato___Tomato_mosaic_virus": ("Tomato", "Tomato Mosaic Virus"),
    "Tomato___healthy": ("Tomato", "Healthy"),
}

# Supported crops (extracted from classes)
SUPPORTED_CROPS = sorted(set([CLASS_DISPLAY_NAMES[c][0] for c in PLANTVILLAGE_CLASSES]))

# Model configuration
MODEL_PATH = os.environ.get("MODEL_PATH", "models/plant_disease_model.h5")
IMG_SIZE = (224, 224)
CONFIDENCE_THRESHOLD = 0.5  # Minimum confidence for confident prediction

# Global model variable
model = None


def create_model(num_classes: int = 38) -> tf.keras.Model:
    """Create the model architecture (MobileNetV2 + classification head)."""
    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(224, 224, 3),
        include_top=False,
        weights="imagenet"
    )
    base_model.trainable = False  # Frozen feature extractor
    
    inputs = tf.keras.Input(shape=(224, 224, 3))
    x = tf.keras.applications.mobilenet_v2.preprocess_input(inputs)
    x = base_model(x, training=False)
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    x = tf.keras.layers.Dropout(0.2)(x)
    outputs = tf.keras.layers.Dense(num_classes, activation="softmax")(x)
    
    model = tf.keras.Model(inputs, outputs)
    return model


def load_model() -> tf.keras.Model:
    """Load or create the model."""
    global model
    
    if os.path.exists(MODEL_PATH):
        logger.info(f"Loading model from {MODEL_PATH}")
        model = tf.keras.models.load_model(MODEL_PATH)
    else:
        logger.warning(f"Model not found at {MODEL_PATH}, creating new model with ImageNet weights")
        logger.warning("Model will perform random predictions until trained weights are loaded!")
        model = create_model(len(PLANTVILLAGE_CLASSES))
    
    return model


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """Preprocess uploaded image for model inference."""
    try:
        img = Image.open(io.BytesIO(image_bytes))
        # Convert to RGB if needed
        if img.mode != "RGB":
            img = img.convert("RGB")
        # Resize to model input size
        img = img.resize(IMG_SIZE, Image.Resampling.LANCZOS)
        # Convert to numpy array
        img_array = np.array(img, dtype=np.float32)
        # Add batch dimension
        img_array = np.expand_dims(img_array, axis=0)
        return img_array
    except Exception as e:
        logger.error(f"Image preprocessing failed: {e}")
        raise HTTPException(status_code=400, detail=f"Invalid image: {str(e)}")


def parse_prediction(class_idx: int, confidence: float) -> dict:
    """Parse model prediction into crop/disease info."""
    class_name = PLANTVILLAGE_CLASSES[class_idx]
    crop, disease = CLASS_DISPLAY_NAMES.get(class_name, ("Unknown", "Unknown"))
    is_healthy = "healthy" in class_name.lower()
    
    return {
        "class_name": class_name,
        "crop": crop,
        "disease": disease if not is_healthy else "Healthy",
        "confidence": float(confidence),
        "is_healthy": is_healthy,
        "is_confident": confidence >= CONFIDENCE_THRESHOLD
    }


# Pydantic models for API
class PredictionResponse(BaseModel):
    success: bool
    message: str
    data: dict


class HealthResponse(BaseModel):
    status: str
    service: str
    model_loaded: bool
    model_path: str
    classes: int
    supported_crops: List[str]


# FastAPI lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting ML Inference Service...")
    load_model()
    logger.info("ML Inference Service ready")
    yield
    # Shutdown
    logger.info("Shutting down ML Inference Service...")


# Create FastAPI app
app = FastAPI(
    title="KrishiMitra Disease Detection ML Service",
    description="Plant disease classification using TensorFlow/Keras",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        service="KrishiMitra ML Inference Service",
        model_loaded=model is not None,
        model_path=MODEL_PATH,
        classes=len(PLANTVILLAGE_CLASSES),
        supported_crops=SUPPORTED_CROPS
    )


@app.get("/classes")
async def get_classes():
    """Get all supported disease classes."""
    return {
        "classes": PLANTVILLAGE_CLASSES,
        "display_names": CLASS_DISPLAY_NAMES,
        "supported_crops": SUPPORTED_CROPS
    }


@app.post("/predict", response_model=PredictionResponse)
async def predict(file: UploadFile = File(...)):
    """
    Predict plant disease from uploaded image.
    
    Accepts: image/jpeg, image/png, image/webp
    Returns: crop, disease, confidence, and recommendations
    """
    # Validate file type
    allowed_types = {"image/jpeg", "image/png", "image/webp", "image/jpg"}
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type: {file.content_type}. Supported: JPEG, PNG, WebP"
        )
    
    # Validate file size (max 10MB)
    max_size = 10 * 1024 * 1024
    content = await file.read()
    if len(content) > max_size:
        raise HTTPException(status_code=400, detail="File too large. Maximum size: 10MB")
    
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Empty file")
    
    # Preprocess image
    img_array = preprocess_image(content)
    
    # Run inference
    try:
        predictions = model.predict(img_array, verbose=0)
        probs = predictions[0]
        class_idx = int(np.argmax(probs))
        confidence = float(probs[class_idx])
    except Exception as e:
        logger.error(f"Inference failed: {e}")
        raise HTTPException(status_code=500, detail="Model inference failed")
    
    # Parse prediction
    result = parse_prediction(class_idx, confidence)
    
    # Generate recommendations based on prediction
    recommendations = generate_recommendations(result)
    
    # Determine response message
    if result["is_confident"]:
        if result["is_healthy"]:
            message = f"Healthy {result['crop']} leaf detected with high confidence"
        else:
            message = f"{result['disease']} detected on {result['crop']} with high confidence"
    else:
        message = "The image could not be classified confidently. Please try with a clearer image of a supported crop."
    
    return PredictionResponse(
        success=True,
        message=message,
        data={
            "crop": result["crop"],
            "disease": result["disease"] if not result["is_healthy"] else "Healthy",
            "confidence": result["confidence"],
            "is_healthy": result["is_healthy"],
            "is_confident": result["is_confident"],
            "recommendations": recommendations,
            "model_version": "1.0.0-plantvillage-mobilenetv2",
            "supported_crops": SUPPORTED_CROPS
        }
    )


def generate_recommendations(result: dict) -> list:
    """Generate basic recommendations based on prediction."""
    recommendations = []
    
    if result["is_healthy"]:
        recommendations.append("Continue current care practices")
        recommendations.append("Monitor regularly for early signs of disease")
        return recommendations
    
    # Disease-specific recommendations (general guidance only)
    disease_lower = result["disease"].lower()
    crop = result["crop"].lower()
    
    if "blight" in disease_lower:
        recommendations.append("Remove and destroy infected leaves immediately")
        recommendations.append("Improve air circulation around plants")
        recommendations.append("Avoid overhead watering; water at base of plant")
        recommendations.append("Consider copper-based fungicide (consult local KVK for dosage)")
    elif "rust" in disease_lower:
        recommendations.append("Remove infected leaves and debris")
        recommendations.append("Ensure proper spacing for air flow")
        recommendations.append("Apply appropriate fungicide early in season (consult local agricultural officer)")
    elif "spot" in disease_lower or "scab" in disease_lower:
        recommendations.append("Remove affected plant parts")
        recommendations.append("Avoid wet foliage; use drip irrigation")
        recommendations.append("Consider resistant varieties for next season")
    elif "mildew" in disease_lower:
        recommendations.append("Improve ventilation and reduce humidity")
        recommendations.append("Remove severely infected leaves")
        recommendations.append("Consider sulfur-based fungicide (consult local expert)")
    elif "virus" in disease_lower or "mosaic" in disease_lower:
        recommendations.append("Remove and destroy infected plants immediately")
        recommendations.append("Control insect vectors (aphids, whiteflies)")
        recommendations.append("Use virus-free seeds/seedlings")
    elif "bacterial" in disease_lower:
        recommendations.append("Remove infected plant material")
        recommendations.append("Avoid working with wet plants")
        recommendations.append("Consider copper-based bactericide (consult KVK)")
    else:
        recommendations.append("Consult local agricultural extension officer (KVK) for specific treatment")
        recommendations.append("Follow integrated pest management practices")
    
    recommendations.append("Always consult your local Krishi Vigyan Kendra (KVK) or agricultural university for verified treatment advice")
    
    return recommendations


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)