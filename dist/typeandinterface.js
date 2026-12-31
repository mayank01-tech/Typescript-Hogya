"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*  adding new field to data type created using
type alias (type) will  throw an error
type details = {
marks:number
}:- error will occur and new field  will not  get added to details
  */
let stu1 = {
    name: "Harsh",
    class: "12B",
    age: 17,
    istudent: true
};
let stu2 = {
    name: "Harshita",
    class: "12B",
    age: 18,
    istudent: false
};
function printStu(details) {
    return {
        name: details.name,
        class: details.class,
        age: details.age,
        student: details.istudent
    };
}
let getdetail = printStu(stu1);
let getdetail2 = printStu(stu2);
console.log(getdetail);
console.log(getdetail2);
function carDekho(car) {
    console.log(car.mechanism); // if you try to change value you will  see that it have both properties or keys from car and control
}
//# sourceMappingURL=typeandinterface.js.map