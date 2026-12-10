# KrishiMitra ML Inference Service

Plant disease classification service using TensorFlow/Keras with MobileNetV2 architecture trained on the PlantVillage dataset.

## Overview

This service provides a REST API for crop disease detection from leaf images. It uses a MobileNetV2 feature extractor with a classification head for 38 PlantVillage disease classes across 14 crop types.

## Supported Crops & Diseases

The model recognizes 38 classes covering 14 crops:

| Crop | Disease Classes |
|------|-----------------|
| Apple | Apple Scab, Black Rot, Cedar Apple Rust, Healthy |
| Blueberry | Healthy |
| Cherry | Powdery Mildew, Healthy |
| Corn | Cercospora Leaf Spot/Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy |
| Grape | Black Rot, Esca (Black Measles), Leaf Blight (Isariopsis Leaf Spot), Healthy |
| Orange | Huanglongbing (Citrus Greening) |
| Peach | Bacterial Spot, Healthy |
| Pepper (Bell) | Bacterial Spot, Healthy |
| Potato | Early Blight, Late Blight, Healthy |
| Raspberry | Healthy |
| Soybean | Healthy |
| Squash | Powdery Mildew |
| Strawberry | Leaf Scorch, Healthy |
| Tomato | Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy |

## Model Architecture

- **Base**: MobileNetV2 (ImageNet pre-trained, frozen)
- **Head**: GlobalAveragePooling2D → Dropout(0.2) → Dense(38, softmax)
- **Input**: 224×224×3 RGB images
- **Preprocessing**: MobileNetV2 preprocessing (tf.keras.applications.mobilenet_v2.preprocess_input)
- **Parameters**: ~2.3M (mostly frozen base)

## API Endpoints

### Health Check
```
GET /health
```

### List Supported Classes
```
GET /classes
```

### Predict Disease
```
POST /predict
Content-Type: multipart/form-data
Body: file (image/jpeg, image/png, image/webp, max 10MB)
```

Response:
```json
{
  "success": true,
  "message": "Early Blight detected on Tomato with high confidence",
  "data": {
    "crop": "Tomato",
    "disease": "Early Blight",
    "confidence": 0.91,
    "is_healthy": false,
    "is_confident": true,
    "recommendations": [...],
    "model_version": "1.0.0-plantvillage-mobilenetv2",
    "supported_crops": [...]
  }
}
```

## Setup

### Requirements
- Python 3.10+
- TensorFlow 2.17+
- FastAPI 0.110+
- Uvicorn 0.29+

### Installation
```bash
pip install -r requirements.txt
```

### Model Setup

For production use, place a trained model at:
```
models/plant_disease_model.h5
```

If no model is found, a new model with ImageNet weights will be created (random predictions).

### Running the Service
```bash
python main.py
# Or on Windows:
start_service.bat
```

Service runs on `http://localhost:8001`

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MODEL_PATH` | `models/plant_disease_model.h5` | Path to trained model file |
| `CONFIDENCE_THRESHOLD` | `0.5` | Minimum confidence for confident prediction |

## Deployment Considerations

1. **Model Hosting**: For production, host the trained model (.h5 file) on a model registry or cloud storage. Download at startup if not present.

2. **Memory**: TensorFlow + MobileNetV2 requires ~500MB RAM minimum.

3. **GPU**: Optional but recommended for higher throughput. TensorFlow will auto-detect GPU.

4. **Scaling**: Run multiple Uvicorn workers behind a load balancer for production.

5. **Health Checks**: Use `/health` endpoint for container orchestration.

## Dataset & Licensing

- **Dataset**: PlantVillage (Hughes & Salathé, 2015)
- **License**: PlantVillage dataset is released under Creative Commons Attribution 4.0 International (CC BY 4.0)
- **Source**: https://github.com/spMohanty/PlantVillage-Dataset
- **Classes**: 38 classes, ~54,000 images
- **Note**: Images are primarily from controlled backgrounds. Real-field performance may vary.

## Model Training (for production)

To train a production model:

```python
# 1. Download PlantVillage dataset
# 2. Split into train/val/test
# 3. Fine-tune MobileNetV2 on the dataset
# 4. Save as models/plant_disease_model.h5
```

## Limitations

1. **Controlled Backgrounds**: PlantVillage images have uniform backgrounds; field photos may reduce accuracy.
2. **Limited Crops**: Only 14 crops supported. Not suitable for other crops.
3. **No Severity Estimation**: Model classifies disease presence only, not severity.
4. **Single Leaf Focus**: Best results with single leaf images.
5. **Confidence Calibration**: Softmax outputs may be overconfident; use threshold.

## Disclaimer

This tool provides automated image classification for educational and preliminary screening purposes only. Always consult local agricultural experts (KVK, agricultural universities) for verified diagnosis and treatment advice before applying any chemicals.