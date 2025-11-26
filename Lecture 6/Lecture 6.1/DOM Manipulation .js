// DOM Manipulation

    // Selecting with id
/* let heading = document.getElementById("heading");
console.log(heading); */

    // Selecting with class
/* let headingclass = document.getElementsByClassName("heading-class");
console.dir(headingclass);
console.log(headingclass); */

   // Selecting with tag
/* let para = document.getElementsByTagName("p");
console.log(para);
console.dir(para); */



  //Query Selector
    // Selecting for single element
/* let element = document.querySelector("p")
console.log(element);
console.dir(element); */

    // Selecting for all element
let element = document.querySelectorAll("p");
console.log(element);
console.dir(element);

let myclass = document.querySelectorAll(".heading-class");
console.log(myclass);
console.dir(myclass);