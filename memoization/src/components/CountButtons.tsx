import { memo } from 'react';

interface CountButtonsProps {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

function CountButtons({ onIncrement, onDecrement, onReset }: CountButtonsProps) {
  console.log('Rendering CountButtons', new Date().toISOString());
  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={onIncrement}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg active:scale-95"
      >
        +
      </button>
      <button
        onClick={onReset}
        className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg active:scale-95"
      >
        Reset
      </button>
      <button
        onClick={onDecrement}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg active:scale-95"
      >
        -
      </button>
    </div>
  );
}

// memo 메모이제이션 처리
export default memo(CountButtons);
