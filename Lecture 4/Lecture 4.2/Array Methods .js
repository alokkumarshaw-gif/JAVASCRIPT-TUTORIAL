// Array Methods

/*let foodItems = ["potato", "apple", "litchi", "tomato"];
console.log(foodItems);

foodItems.push("chips", "burger", "paneer"); // Push (add items in end)
console.log(foodItems); */


/*let foodItems = ["potato", "apple", "litchi", "tomato"];
console.log(foodItems);
let deletedItem = foodItems.pop();
foodItems.pop(); // Pop (delete items from end)
console.log(foodItems);
console.log("deleted", deletedItem); */


/*let foodItems = ["potato", "apple", "litchi", "tomato"];
console.log(foodItems);
console.log(foodItems.toString());  // toString (convert array to string)
console.log(foodItems); */


/* let marvelHeroes = ["thor", "spiderman", "ironman"];
let dcHeroes = ["superman", "batman"];
let indianHeroes = ["shaktiman", "krish"];

let heroes = marvelHeroes.concat(dcHeroes, indianHeroes); // Concat (add multiple array)
console.log(heroes); */


/* let marvelHeroes = ["thor", "spiderman", "ironman"];

marvelHeroes.unshift("antman"); // Unshift (add item in start)
console.log(marvelHeroes); */


/* let marvelHeroes = ["thor", "spiderman", "ironman"];
console.log(marvelHeroes);
let val = marvelHeroes.shift()  // Shift (delete item in start)
console.log("deleted ", val);
console.log(marvelHeroes) */


/* let foodItems = ["potato", "apple", "litchi", "tomato", "pea"];
console.log(foodItems);
// Slice (returns a piece of the array)
//console.log(foodItems.slice());   // ['potato', 'apple', 'litchi', 'tomato', 'pea']
//console.log(foodItems.slice(1));  // ['apple', 'litchi', 'tomato', 'pea']
console.log(foodItems.slice(1, 4)); // ['apple', 'litchi', 'tomato'] */


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(arr);
                      // Splice (add, remove, replace in original array)
// Replace Element
// let res = arr.splice(2, 2, 101, 102);
// console.log(arr); //[1, 2, 101, 102, 5, 6, 7, 8, 9]

// Add Element
// let res = arr.splice(2, 0, 101, 102);
// console.log(arr); // [1, 2, 101, 102, 3, 4, 5, 6, 7, 8, 9]


// Delete Element
// let res = arr.splice(2, 1);
// console.log(arr); // [1, 2, 4, 5, 6, 7, 8, 9]