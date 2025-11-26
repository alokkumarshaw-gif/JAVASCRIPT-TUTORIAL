// // Pratice 1

// let DATA = "secret information";

// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email;
//     }

//     viewData() {
//         console.log("data = ", DATA);
//     }
// }

// let student1 = new User("alok", "alok@email.com");
// let student2 = new User("sabir", "sabir@email.com");

// let teacher1 = new User("dean", "dean@email.com");


// Pratice 1

let DATA = "secret information";

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    viewData() {
        console.log("data = ", DATA);
    }
}

class Admin extends User {
    constructor(name, email) {
        super(name, email);
    }
    editData() {
        DATA = "some new value";
    }
}

let student1 = new User("alok", "alok@email.com");
let student2 = new User("sabir", "sabir@email.com");

let teacher1 = new User("dean", "dean@email.com"); 

let admin1 = new Admin("admin","admin@email.com");


// Error Handling 

let a = 5;
let b = 10;
console.log("a = ", a);
console.log("b = ", b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
try {
    console.log("a+b = ", a + c);  //error  
} catch (err) {
    console.log(err);
}
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);


