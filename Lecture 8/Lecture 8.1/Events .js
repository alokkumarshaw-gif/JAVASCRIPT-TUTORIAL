// Event Handling

/* let btn1 = document.querySelector("#btn1");

btn1.onclick = () => {
    console.log("btn1 was clicked");
    let a = 25;
    a++;
    console.log(a); //26
}

let div = document.querySelector("div");
div.onmouseover = () => {
    console.log("you are inside div");
} */


//Event Object 

/*let btn1 = document.querySelector("#btn1");

btn1.onclick = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
}

let div = document.querySelector("div");
div.onmouseover = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
} */


// Event Listeners

let btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", () => {
    console.log("button1 was clicked 1");
})

btn1.addEventListener("click", (evt) => {
    console.log("button1 was clicked 2");
    // console.log(evt);
    // console.log(evt.type);
})

const handler3 = () => {
    console.log("button1 was clicked 3");
};

btn1.addEventListener("click", handler3)

btn1.addEventListener("click", () => {
    console.log("button1 was clicked 4");
})

btn1.removeEventListener("click", handler3);