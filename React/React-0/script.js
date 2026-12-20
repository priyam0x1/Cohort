let h1 = document.createElement("h1");
h1.textContent = "Hello";
document.body.append(h1);

let rh1 = React.createElement("h1");

console.log("Real Dom -> ", h1);
console.log("Virtual Dom -> ", rh1);
