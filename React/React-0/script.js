// ===========================================Real Dom===============================================================
let h1 = document.createElement("h1");
h1.textContent = "Hello - From Real DOM";
h1.classList.add("box");
document.body.append(h1);
console.log("Real Dom -> ", h1);
// ===========================================Real Dom===============================================================

// ===========================================Virtual Dom===============================================================
// let rh1 = React.createElement(
//   "h1",
//   { class: "box", id: "id-01" },
//   React.createElement("span", { class: "under_h1" }, "i am under h1"),
// );
// console.log("Virtual Dom -> ", rh1);
// console.log(ReactDOM);

// let realDomElement = document.querySelector("#root"); // Real DOM Element
// let rootOfReact = ReactDOM.createRoot(realDomElement);
// rootOfReact.render(rh1);

let task = document.querySelector("#task");
let rh1 = React.createElement(
  "h1",
  {},
  React.createElement("span", {}, "i m span"),
);
ReactDOM.createRoot(task).render(rh1);

// ===========================================Virtual Dom===============================================================

// ==========================================Import Export Concept======================================================
import { a, sum } from "./main.js";
console.log(a);
console.log(sum(70, 50));
// ==========================================Import Export Concept======================================================
