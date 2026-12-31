"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// hey in this file we are going to make class in typescript bby //
//class are the blueprints used to create the objects//
class student {
    studentName = "mayank"; //this vairable can be accesed without any function because its public
    studentID = 233; // this is private variable cannot be accesed outside the class but can be accesed using public methods 
    #stuis = true; // private variable can also be declared using # 
    branch = "computer"; //this can be accesed with a class aur any inheritance of the class 
    idout() {
        return this.studentID;
    }
    isstu() {
        return this.#stuis;
    }
}
class branches extends student {
    getbranch() {
        return this.branch;
    }
}
let stu1 = new student();
console.log(stu1.idout());
console.log(stu1.isstu());
console.log(new branches().getbranch());
// readonly value
class cup {
    capacity = 250;
    constructor(capacity) {
        this.capacity = capacity;
    }
}
// getter and setter//
class chai {
    _sugar = 2;
    get sugarle() {
        return this._sugar;
    }
    set sugar(value) {
        if (value > 5) {
            throw new Error("MAROGE KYA ITNI CHINI PIKAR");
        }
        else
            this._sugar = value;
    }
}
const modernchai = new chai();
modernchai.sugar = 5;
console.log(modernchai.sugarle);
//# sourceMappingURL=OOPS.js.map