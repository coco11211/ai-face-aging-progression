# AI Face Aging Backend

Python FastAPI backend for processing face aging transformations.

## Installation

```bash
pip install -r requirements.txt
```

## Running the Server

```bash
python main.py
```

The server will start on `http://localhost:8000`

## API Endpoints

### Health Check
```
GET /health
```

### Process Image
```
POST /process
Content-Type: application/json

{
  "image": "base64_encoded_image_data",
  "target_age": 50
}
```

## Development

The current implementation uses algorithmic image processing to simulate aging effects. For production use, consider integrating a trained deep learning model such as:

- SAM (Style-based Age Manipulation)
- Age-cGAN
- IPCGAN (Identity-Preserved Conditional GAN)

## API Documentation

Interactive API documentation is available at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
