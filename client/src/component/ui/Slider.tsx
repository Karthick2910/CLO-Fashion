import React from 'react';

interface SliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  disabled?: boolean;
}

const Slider: React.FC<SliderProps> = ({ min, max, value, onChange, disabled = false }) => {
  const handleChange = (index: number, newValue: number) => {
    const newRange: [number, number] = [...value];
    newRange[index] = newValue;
    
    // Ensure min doesn't exceed max and vice versa
    if (index === 0 && newValue > value[1]) {
      newRange[1] = newValue;
    } else if (index === 1 && newValue < value[0]) {
      newRange[0] = newValue;
    }
    
    onChange(newRange);
  };

  return (
    <div className={`space-y-4 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value[0]}
          onChange={(e) => handleChange(0, parseInt(e.target.value))}
          className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
          style={{ zIndex: 1 }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value[1]}
          onChange={(e) => handleChange(1, parseInt(e.target.value))}
          className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
          style={{ zIndex: 2 }}
        />
        <div className="relative h-2 bg-gray-200 rounded-lg">
          <div
            className="absolute h-full bg-blue-500 rounded-lg"
            style={{
              left: `${(value[0] / max) * 100}%`,
              width: `${((value[1] - value[0]) / max) * 100}%`,
            }}
          />
        </div>
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        <span>${value[0]}</span>
        <span>${value[1]}</span>
      </div>
    </div>
  );
};

export default Slider;