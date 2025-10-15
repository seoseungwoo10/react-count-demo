import CountDisplay from './CountDisplay';
import CountButtons from './CountButtons';

interface CountProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

function Count({ count, onIncrement, onDecrement, onReset }: CountProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <CountDisplay count={count} />
      <CountButtons
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        onReset={onReset}
      />
    </div>
  );
}

export default Count;
