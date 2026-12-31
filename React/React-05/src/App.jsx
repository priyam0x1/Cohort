import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({
    name: "Priyam",
  });

  return (
    <div>
      <h1>Hello</h1>
      <h1>Count is - {count}</h1>
      <h1>Name is - {user.name} </h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          user.name = "Tarini";
        }}
      >
        Change Name
      </button>
    </div>
  );
};

export default App;
