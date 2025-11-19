"""
Setup script for the Python backend
"""

from setuptools import setup, find_packages

setup(
    name="ai-face-aging-backend",
    version="1.0.0",
    description="Python backend for AI Face Aging Progression",
    packages=find_packages(),
    install_requires=[
        "fastapi>=0.109.0",
        "uvicorn[standard]>=0.27.0",
        "pydantic>=2.5.3",
        "pillow>=10.2.0",
        "numpy>=1.26.3",
        "scipy>=1.11.4",
        "python-multipart>=0.0.6",
    ],
    python_requires=">=3.8",
)
