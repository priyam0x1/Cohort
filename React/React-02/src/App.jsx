import React from "react";

let App = () => {
  let ui = React.createElement("div", {}, [
    React.createElement("h1", {}, "Hello"),
    React.createElement("h2", {}, "Bye"),
    React.createElement("h3", {}, "Vapas aaooo"),
  ]);
  return ui;
};
export default App;
