// Function

// function myFunction () {
//    console.log("Welcome to my team");
//    console.log("my team name is techviman");
// }

// myFunction ();
// myFunction ();

/* function myFunction (msg) {
   //parameter -> input
    console.log(msg);
}

 myFunction ("I love JS"); //argument */

 /* function sum(x, y) {
    console.log("x + y = ", x + y);  //OR
 } */

/* function sum(x, y) {
    s = x + y;
    console.log("before return");
    return s;
 }

 let val = sum(3, 4);
 console.log(val); */


//  const arrowSum = (a, b) => {
//     console.log(a + b);
//  }

/* // add function
 function mul(a, b) {
    return a + b ;

 }

 const arrowSum = (a, b) => {
    console.log(a + b);
 }; */


 // multiplication function
/* function mul(a, b) {
    return a * b ;
 }

 const arrowMul = (a, b) => {
    console.log(a * b);
 }; */


 /*let arr = [1, 2, 3, 4, 5];

 arr.forEach(function printVal(val) { // arr.forEach ((val) => {console.log(val);});
    console.log(val);
 } ); */


 /* let nums = [2, 3, 4, 5, 6];

 let newArr = nums.map((val) => {
    return val * val;
 }) ;

 console.log(newArr); */
 
// let calcSquare = ((num) => {
//     console.log(num * num);
// });

/*let arr = [1, 2, 3, 4, 5, 6, 7];

 let evenArr = arr.filter((val) => {
    return val % 2 === 0;
 }) ;

 console.log(evenArr); */

 let arr = [1, 2, 3, 4];

 const output = arr.reduce((res, curr) => {
    return res + curr ;
 });

 console.log(output);