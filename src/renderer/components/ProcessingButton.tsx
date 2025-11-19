import React from 'react';

interface ProcessingButtonProps {
  onClick: () => void;
  isProcessing: boolean;
  disabled?: boolean;
}

const ProcessingButton: React.FC<ProcessingButtonProps> = ({
  onClick,
  isProcessing,
  disabled
}) => {
  return (
    <button
      onClick={onClick}
      disabled={isProcessing || disabled}
      className={`btn btn-process ${isProcessing ? 'processing' : ''}`}
    >
      {isProcessing ? (
        <>
          <span className="spinner"></span>
          Processing...
        </>
      ) : (
        'Generate Aged Face'
      )}
    </button>
  );
};

export default ProcessingButton;
