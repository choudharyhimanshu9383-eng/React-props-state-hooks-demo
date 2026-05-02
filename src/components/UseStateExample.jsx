import { useState } from "react";

function UseStateExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default UseStateExample;