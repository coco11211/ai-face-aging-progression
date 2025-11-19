import React, { useState, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import ImagePreview from './components/ImagePreview';
import AgeSlider from './components/AgeSlider';
import ProcessingButton from './components/ProcessingButton';
import Header from './components/Header';
import axios from 'axios';

interface ProcessedImage {
  data: string;
  age: number;
}

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [targetAge, setTargetAge] = useState<number>(50);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [backendUrl, setBackendUrl] = useState<string>('');
  const [backendReady, setBackendReady] = useState<boolean>(false);

  useEffect(() => {
    // Get backend URL and check if it's ready
    const initBackend = async () => {
      try {
        const url = await window.electronAPI.getBackendUrl();
        setBackendUrl(url);

        // Poll backend until ready
        const checkBackend = async () => {
          try {
            await axios.get(`${url}/health`, { timeout: 2000 });
            setBackendReady(true);
            return true;
          } catch (err) {
            return false;
          }
        };

        // Try for 30 seconds
        for (let i = 0; i < 15; i++) {
          if (await checkBackend()) {
            break;
          }
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      } catch (err) {
        console.error('Failed to initialize backend:', err);
      }
    };

    initBackend();
  }, []);

  const handleImageSelect = async () => {
    try {
      const result = await window.electronAPI.selectImage();
      if (result) {
        setSelectedImage(result.data);
        setProcessedImage(null);
        setError(null);
      }
    } catch (err) {
      setError('Failed to load image');
      console.error(err);
    }
  };

  const handleProcess = async () => {
    if (!selectedImage || !backendReady) {
      setError('Backend not ready or no image selected');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const base64Data = selectedImage.split(',')[1];

      const response = await axios.post(
        `${backendUrl}/process`,
        {
          image: base64Data,
          target_age: targetAge
        },
        {
          timeout: 30000,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data && response.data.processed_image) {
        setProcessedImage({
          data: `data:image/png;base64,${response.data.processed_image}`,
          age: targetAge
        });
      } else {
        setError('Invalid response from backend');
      }
    } catch (err: any) {
      console.error('Processing error:', err);
      if (err.code === 'ECONNREFUSED') {
        setError('Cannot connect to AI backend. Please wait for it to start.');
      } else if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Failed to process image. Please try again.');
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    if (!processedImage) return;

    try {
      const suggestedName = `aged-${targetAge}.png`;
      const savedPath = await window.electronAPI.saveImage(
        processedImage.data,
        suggestedName
      );

      if (savedPath) {
        alert(`Image saved successfully to: ${savedPath}`);
      }
    } catch (err) {
      setError('Failed to save image');
      console.error(err);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setProcessedImage(null);
    setError(null);
    setTargetAge(50);
  };

  return (
    <div className="app">
      <Header backendReady={backendReady} />

      <div className="main-content">
        <div className="control-panel">
          <h2>Face Aging Progression</h2>

          {!backendReady && (
            <div className="status-message warning">
              AI Backend is starting... Please wait.
            </div>
          )}

          {error && (
            <div className="status-message error">
              {error}
            </div>
          )}

          <ImageUploader
            onSelect={handleImageSelect}
            hasImage={!!selectedImage}
          />

          {selectedImage && (
            <>
              <AgeSlider
                value={targetAge}
                onChange={setTargetAge}
                disabled={isProcessing}
              />

              <ProcessingButton
                onClick={handleProcess}
                isProcessing={isProcessing}
                disabled={!backendReady}
              />

              {processedImage && (
                <div className="action-buttons">
                  <button onClick={handleSave} className="btn btn-success">
                    Save Result
                  </button>
                  <button onClick={handleReset} className="btn btn-secondary">
                    Reset
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <div className="preview-panel">
          <ImagePreview
            originalImage={selectedImage}
            processedImage={processedImage?.data}
            targetAge={targetAge}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
