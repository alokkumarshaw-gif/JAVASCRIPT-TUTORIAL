// for Loop

     // Print 1 to 5
/*for (let i = 1; i <= 5; i++) {
   console.log("Alok Kumar");
}

console.log("loop has ended"); */

     // Calculate sum of 1 to 5
/*let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum = sum + i;   
}
console.log("sum = ", sum);
console.log("loop has ended");*/


// while Loop

/*let i = 1;
while (i <= 5) {
     console.log("Alok Kumar Shaw");
     i++;
} */


// do-while loop

/*let i = 20;
do {
   console.log("Alok Kumar Shaw");
   i++;
} while (i <= 10); */

     // Print 1 to 5
/*let i = 1;
do {
   console.log("i =", i);
   i++;
} while (i <= 10); */


// for-of Loop

/*let str = "Alok Kumar Shaw"
let size = 0;

for (let i of str) {
     //iterator -> characters
     console.log("i = ", i);
     size++;
}

console.log("string size = ", size) */


// for-in Loop

let student = {
     name: "Rahul Kumar",
     age: 20,
     cgpa: 7.5,
     isPass: true,
};

for (let key in student) {
     console.log("key = ", key, " value = ", student[key])
}