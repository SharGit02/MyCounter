import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const Increment = () => {
    setCount(count + 1);
  };

  const Decrement = () => {
    setCount(count - 1);
  };

  const Reset = () => {
    setCount(0);
  };

  return (
    <div className="text-center p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Counter
      </h1>

      <div className="text-8xl font-black text-blue-600 mb-10">
        {count}
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={Decrement}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded shadow"
        >
          Minus
        </button>

        <button
          onClick={Reset}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded shadow"
        >
          Reset
        </button>

        <button
          onClick={Increment}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded shadow"
        >
          Plus
        </button>
      </div>

    </div>
  );
}
