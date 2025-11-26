// Pratice 1

/*let marks = [85, 97, 44, 37, 76, 60];
let sum = 0;

for (let val of marks) {
    sum += val ;
}

let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`); */


// Pratice 2

/*let items = [250, 645, 300, 900, 50]

/*for (let i = 0; i < items.length; i++) {
    let offer = items[i]/10;
    items[i] -= offer;  
}

console.log(items); */  //Second method

/*let i = 0
for (let val of items) {
    let offer = val/10;
    items[i] -= offer;
    console.log(`value after offer = ${items[i]}`);
    i++;
} */


// Pratice 3

let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// companies.shift(); // a

//companies.splice(2, 1, "Ola"); // b

companies.push("Amazon"); // c
console.log(companies)