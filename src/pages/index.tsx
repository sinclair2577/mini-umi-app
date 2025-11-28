import { throttled } from '@/utils/optimize';
import { useCallback, useEffect, useState } from 'react';

export default function HomePage() {
  const [formInput, setFormInput] = useState();
  const handleThrottledMove = useCallback(
    throttled(() => {
      setFormInput(() => formInput);
      console.log('输入内容为', formInput);
    }, 1000),
    [],
  );

  const test = async () => {
    return new Promise((resolve) => resolve({ name: 'Jack', age: 24 }));
  };

  useEffect(() => {
    console.log(test().then((resolve) => resolve('yes')));
  }, []);

  return (
    <div className="p-5 h-screen">
      <div className="mb-5">
        <input
          type="text"
          value={formInput}
          onChange={handleThrottledMove}
          placeholder="Please Input"
        />

        <button>Click me</button>
      </div>
    </div>
  );
}
