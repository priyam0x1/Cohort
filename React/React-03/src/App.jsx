import React, { useState } from "react";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const App = () => {
  let [count, setCount] = useState(0);
  let [flag, setFlag] = useState(true);
  console.log(flag);
  console.log(count);
  return (
    <div>
      <h1>Count is - {count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <button
        onClick={() => {
          setFlag(false);
        }}
      >
        Change boolean
      </button>
    </div>
  );
};

export default App;
