// ===========================================Real Dom===============================================================
let h1 = document.createElement("h1");
h1.textContent = "Hello - From Real DOM";
h1.classList.add("box");
document.body.append(h1);
console.log("Real Dom -> ", h1);
// ===========================================Real Dom===============================================================

// ===========================================Virtual Dom===============================================================
let rh1 = React.createElement(
  "h1",
  { class: "box", id: "id-01" },
  React.createElement("span", { class: "under_h1" }, "i am under h1"),
);
console.log("Virtual Dom -> ", rh1);
console.log(ReactDOM);

let realDomElement = document.querySelector("#root"); // Real DOM Element
let rootOfReact = ReactDOM.createRoot(realDomElement);
rootOfReact.render(rh1);

// ===========================================Virtual Dom===============================================================
