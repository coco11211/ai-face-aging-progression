#!/usr/bin/env python3
"""
AI Face Aging Progression Backend
FastAPI server for processing face aging
"""

import sys
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import base64
import io
from PIL import Image
import numpy as np

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Face Aging API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ProcessRequest(BaseModel):
    image: str  # Base64 encoded image
    target_age: int


class ProcessResponse(BaseModel):
    processed_image: str  # Base64 encoded image
    target_age: int
    message: str


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "ai-face-aging"}


@app.post("/process", response_model=ProcessResponse)
async def process_image(request: ProcessRequest):
    """
    Process face image for aging progression
    """
    try:
        logger.info(f"Processing image for target age: {request.target_age}")

        # Decode base64 image
        image_data = base64.b64decode(request.image)
        image = Image.open(io.BytesIO(image_data))

        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')

        # Process the image for aging
        aged_image = apply_aging_effect(image, request.target_age)

        # Encode result to base64
        buffered = io.BytesIO()
        aged_image.save(buffered, format="PNG")
        img_str = base64.b64encode(buffered.getvalue()).decode()

        logger.info("Image processing completed successfully")

        return ProcessResponse(
            processed_image=img_str,
            target_age=request.target_age,
            message="Image processed successfully"
        )

    except Exception as e:
        logger.error(f"Error processing image: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to process image: {str(e)}")


def apply_aging_effect(image: Image.Image, target_age: int) -> Image.Image:
    """
    Apply aging effect to face image

    This is a simplified aging algorithm that simulates aging effects:
    - Adjusts brightness and contrast
    - Adds noise to simulate skin texture changes
    - Adjusts color tones

    In production, this would be replaced with a deep learning model
    like SAM (Style-based Age Manipulation) or other GAN-based approaches.
    """
    # Convert to numpy array
    img_array = np.array(image, dtype=np.float32)

    # Calculate aging factor (normalized 0-1)
    # Assuming typical ages 20-80, with 50 as baseline
    age_factor = (target_age - 20) / 60.0
    age_factor = np.clip(age_factor, 0, 1)

    # Apply aging transformations

    # 1. Reduce brightness (aging tends to dull skin)
    brightness_reduction = 1.0 - (age_factor * 0.15)
    img_array = img_array * brightness_reduction

    # 2. Reduce contrast slightly
    mean_val = np.mean(img_array)
    contrast_factor = 1.0 - (age_factor * 0.1)
    img_array = mean_val + (img_array - mean_val) * contrast_factor

    # 3. Add yellowing/warmth (aging skin tends toward yellow tones)
    yellow_shift = age_factor * 15
    img_array[:, :, 0] = np.clip(img_array[:, :, 0] + yellow_shift, 0, 255)  # Red
    img_array[:, :, 1] = np.clip(img_array[:, :, 1] + yellow_shift * 0.8, 0, 255)  # Green

    # 4. Add subtle noise to simulate texture (wrinkles, spots)
    noise_intensity = age_factor * 8
    noise = np.random.normal(0, noise_intensity, img_array.shape)
    img_array = img_array + noise

    # 5. Apply slight blur to soften (simulate skin elasticity loss)
    # Using a simple box blur approximation
    if age_factor > 0.3:
        kernel_size = int(3 + age_factor * 2)
        if kernel_size % 2 == 0:
            kernel_size += 1
        img_array = apply_simple_blur(img_array, kernel_size)

    # 6. Desaturate slightly (older skin tends to be less vibrant)
    desaturation_factor = 1.0 - (age_factor * 0.2)
    gray = np.mean(img_array, axis=2, keepdims=True)
    img_array = gray + (img_array - gray) * desaturation_factor

    # Clip values and convert back to uint8
    img_array = np.clip(img_array, 0, 255).astype(np.uint8)

    # Convert back to PIL Image
    result_image = Image.fromarray(img_array)

    return result_image


def apply_simple_blur(img_array: np.ndarray, kernel_size: int) -> np.ndarray:
    """
    Apply a simple box blur to the image
    """
    from scipy.ndimage import uniform_filter

    # Apply uniform filter to each channel
    blurred = np.zeros_like(img_array)
    for i in range(3):
        blurred[:, :, i] = uniform_filter(img_array[:, :, i], size=kernel_size)

    return blurred


if __name__ == "__main__":
    logger.info("Starting AI Face Aging Backend Server...")
    logger.info("Server will be available at http://localhost:8000")
    logger.info("API docs available at http://localhost:8000/docs")

    try:
        uvicorn.run(
            app,
            host="127.0.0.1",
            port=8000,
            log_level="info",
            access_log=True
        )
    except Exception as e:
        logger.error(f"Failed to start server: {e}", exc_info=True)
        sys.exit(1)
