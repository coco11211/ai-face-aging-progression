import React from 'react';

interface AgeSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const AgeSlider: React.FC<AgeSliderProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="age-slider">
      <label htmlFor="age-input">
        <strong>Target Age:</strong> <span className="age-value">{value} years</span>
      </label>
      <input
        id="age-input"
        type="range"
        min="18"
        max="80"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
        className="slider"
      />
      <div className="slider-labels">
        <span>18</span>
        <span>80</span>
      </div>
    </div>
  );
};

export default AgeSlider;
