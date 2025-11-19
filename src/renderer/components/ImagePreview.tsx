import React from 'react';

interface ImagePreviewProps {
  originalImage: string | null;
  processedImage: string | null | undefined;
  targetAge: number;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
  originalImage,
  processedImage,
  targetAge
}) => {
  return (
    <div className="image-preview-container">
      <div className="preview-grid">
        <div className="preview-item">
          <h3>Original</h3>
          <div className="image-box">
            {originalImage ? (
              <img src={originalImage} alt="Original" />
            ) : (
              <div className="placeholder">
                <p>No image selected</p>
                <p className="hint">Select an image to get started</p>
              </div>
            )}
          </div>
        </div>

        <div className="preview-item">
          <h3>Aged to {targetAge} years</h3>
          <div className="image-box">
            {processedImage ? (
              <img src={processedImage} alt={`Aged to ${targetAge}`} />
            ) : (
              <div className="placeholder">
                <p>Processed image will appear here</p>
                <p className="hint">
                  {originalImage
                    ? 'Adjust age and click "Generate Aged Face"'
                    : 'Select an image first'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
