@echo off
echo Starting KrishiMitra ML Inference Service...
echo.
echo This service runs on port 8001
echo Model path: models/plant_disease_model.h5
echo.
echo If model file is not found, a new model with ImageNet weights will be created.
echo For production use, place a trained model at models/plant_disease_model.h5
echo.
cd /d "%~dp0"
python main.py
pause