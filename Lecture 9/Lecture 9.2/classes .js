// class ToyotaCar {
//     start () {
//         console.log("start");
//     }

//     stop () {
//         console.log("stop");
//     }

//     setBrand(brand) {
//         this.brandName = brand;
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("fortuner");
// let lexus = new ToyotaCar();
// lexus.setBrand("fortuner");


class ToyotaCar {
    constructor(brand, mileage) {
        console.log("creating new object");
        this.brand = brand;
        this.mileage = mileage;
    }
    start () {
        console.log("start");
    }

    stop () {
        console.log("stop");
    }
}

let fortuner = new ToyotaCar("fortuner", 100);
console.log(fortuner);
let lexus = new ToyotaCar("lexus", 120);
console.log(lexus);

