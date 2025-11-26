const student = {
    fullName: "Alok Kumar",
    marks:7.2,
    printMarks: function () {
        console.log("marks = ", this.marks); // student.printMarks();
    },
};


const employee = {
    caltax1 () {
        console.log("tax rate is 10%");
    },                                      // Both are same
    // caltax2 : function () {
    //     console.log("tax rate is 10%");
    // }
};

const karanArjun = {
    salary: 50000,
    caltax1 () {
        console.log("tax rate is 20%");
    },
};

const karanArjun2 = {
    salary: 50000,
};

const karanArjun3 = {
    salary: 50000,
};

const karanArjun4 = {
    salary: 50000,
};

karanArjun.__proto__ = employee; // karanArjun.caltax1()
karanArjun2.__proto__ = employee;
karanArjun3.__proto__ = employee;
karanArjun4.__proto__ = employee;
