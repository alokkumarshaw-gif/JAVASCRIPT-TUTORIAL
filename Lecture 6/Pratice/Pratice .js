// Pratice 1

/* let el = document.querySelector("h2");
console.log(el.innerText);

el.innerText = el.innerText + "from Apna College Students"; */


//Pratice 2

 let box = document.querySelectorAll(".box");

 let idx = 1;
 for (div of box) {
    div.innerText = `new unique value ${idx}`;
    idx++;
 }

//  box[0].innerText = "new unique value 1";
//  box[1].innerText = "new unique value 2";
//  box[2].innerText = "new unique value 3";
 