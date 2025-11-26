// Pratice 1

/*for (let num = 0; num <= 100; num++) {
    if (num % 2 ===0) {
        //even number
        console.log("num = ", num);
    }
} */


// Pratice 2

/*let gameNum = 25;
let userNum = prompt("Guess the game number : ");

while (userNum != gameNum) {
    userNum = prompt("You entersd worng number. Guess again : ");
}

console.log("Congratulation, you entered the right number"); */


// Pratice 3

let fullName = prompt("enter your fullname without spaces");

let username = "@" + fullName + fullName.length;
console.log(username)