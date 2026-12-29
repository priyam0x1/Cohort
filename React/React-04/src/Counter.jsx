import React, { useState } from "react";

const Counter = () => {
  console.log("Counter is rendering");
  let [count, setCount] = useState(0);
  let [value, setValue] = useState(0);
  console.log(count);
  return (
    <div>
      <h1>Counter - {count}</h1>
      <h1>Value - {value}</h1>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
          setCount((prev) => prev + 1);
          setCount((prev) => prev + 1);
          setValue((prev) => prev + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;
