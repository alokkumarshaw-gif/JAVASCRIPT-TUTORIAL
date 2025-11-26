class Person {
    constructor() {
        this.species = "homo sapiens";
    }
    eat() {
        console.log("eat");
    }
}


class Engineer extends Person{
    constructor(branch) {
        super();  // to invoke parent class constructor
        this.branchn = branch;
    }

    work() {
        super.eat();
        console.log("solve problem, build something");
    }
}

let engObj = new Engineer("chemical engineer");