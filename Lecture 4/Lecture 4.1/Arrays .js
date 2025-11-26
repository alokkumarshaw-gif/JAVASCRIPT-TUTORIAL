// Arrays

/*let marks = [95, 86, 54, 62, 36];
console.log(marks);
console.log(marks.length); //Property (property hai jo kuch value deta hai)
                           //Method (method hai jo kuch kaam karta hai) */


// Arrays Indices

/*let marks = [95, 86, 54, 62, 36];
console.log(marks[0]); */ 

// Looping over an Array

let heroes = ["ironman", "thor", "hulk", "shaktiman", "antman", "loki"];
// for loop
// for (let i = 0; i < heroes.length; i++) {
//     console.log(heroes[i]);  
// }

// for-of loop
for (let hero of heroes) {
    console.log(hero);
}