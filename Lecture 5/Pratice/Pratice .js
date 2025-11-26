// Pratice 1

/*function countVowels(str) {
    let count = 0;
    for (const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
           count++;
        }
        
    }

    console.log(count);

} */


// Pratice 2
/*const countVow = (str) => {
    let count = 0;
    for (const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
           count++;
        }
        
    }

    console.log(count);
} */


// Pratice 3

/*let nums = [2, 3, 4, 5, 6];

nums.forEach((num) => {
    console.log(num * num);
}); */


// Pratice 4

/*let marks = [97, 64, 32, 49, 99, 86];

let toppers = marks.filter((val) => {
    return val > 90;
}) ;

console.log(toppers); */


// Pratice 5

let n = prompt("enter a number : ");

let arr = [];

for (let i = 1; i <= n; i++) {
    arr[i - 1] = i;
}

console.log(arr);

let sum = arr.reduce((res, curr) => {
    return res + curr;
});

console.log("sum = ", sum);

let factorial = arr.reduce((res, curr) => {
    return res * curr;
});

console.log("factorial = ", factorial);