// Pratice 1


let newBtn = document.createElement("Button");
newBtn.innerText = "Click me";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white"

let body = document.querySelector("body"); //.prepend(newBtn) (OR)
body.prepend(newBtn);


// Pratice 2

let para = document.querySelector("p");
para.classList.add("newClass");


