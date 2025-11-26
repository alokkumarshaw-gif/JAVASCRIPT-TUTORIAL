// class Parent {
//     hello () {
//         console.log("hello");
//     }
// }

// class Child extends Parent {} 

// let obj = new Child();

class Person {
    constructor() {
        this.species = "homo sapiens";
    }
    eat() {
        console.log("eat");
    }

    sleep() {
        console.log("sleep");
    }

    
    work() {
        console.log("do nothing");
    }
}


class Engineer extends Person{
    work() {
        console.log("solve problem, build something");
    }
}

class Doctor extends Person{
    work() {
        console.log("treat patients");
    }
}

let alokObj = new Engineer();

