interface CountDisplayProps {
  count: number;
}

function CountDisplay({ count }: CountDisplayProps) {
  return (
    <div className="w-56 bg-white rounded-2xl shadow-lg p-12 mb-8">
      <div className="text-center">
        <p className="text-gray-700 mb-4 font-extrabold text-2xl">COUNT</p>
        <p className="text-6xl font-bold text-blue-600" style={{ fontSize: '50px' }}>
          {count}
        </p>
      </div>
    </div>
  );
}

export default CountDisplay;
