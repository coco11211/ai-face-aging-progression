import React from 'react';

interface ImageUploaderProps {
  onSelect: () => void;
  hasImage: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onSelect, hasImage }) => {
  return (
    <div className="image-uploader">
      <button onClick={onSelect} className="btn btn-primary upload-btn">
        {hasImage ? 'Change Image' : 'Select Image'}
      </button>
      <p className="upload-hint">
        Supported formats: JPG, PNG, BMP, GIF
      </p>
    </div>
  );
};

export default ImageUploader;
