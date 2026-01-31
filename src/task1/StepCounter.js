import { useState } from "react";


function StepCounter({ initialValue = 0, step = 1 }) {
  const [count, setCount] = useState(initialValue);
  const [history, setHistory] = useState([]);
  const [operationCount, setOperationCount] = useState(0);

  function increment() {
    const newCount = count + step;
    setCount(newCount);
    setHistory([...history, newCount]);
    setOperationCount(operationCount + 1);
  }

  function decrement() {
    const newCount = count - step;
    setCount(newCount);
    setHistory([...history, newCount]);
    setOperationCount(operationCount + 1);
  }

  function reset() {
    setCount(initialValue);
    setHistory([]);
    setOperationCount(0);
  }

  const lastFiveHistory = history.slice(-5);

  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>Current Count: {count}</h3>
      <p>Total Operations: {operationCount}</p>
      <p>History (last 5): {lastFiveHistory.join(", ")}</p>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default StepCounter;