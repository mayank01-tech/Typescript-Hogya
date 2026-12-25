"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student = {
    name: "Mayank",
    age: 18,
    marks: [85, 90, 78, 92, 88]
};
function calculateaverage(student) {
    let count = 0;
    let index = 0;
    student.marks.forEach(element => {
        count = count + element;
        index++;
    });
    return count / index;
}
let result = calculateaverage(student);
console.log(result);
function getresult(result) {
    return new Promise((res, rej) => {
        setTimeout(() => {
            if (result >= 40) {
                res("pass");
            }
            else {
                rej("fail");
            }
        }, 2000);
    });
}
let gettingresult = getresult(result);
gettingresult.then((res) => {
    console.log(res);
}).catch((rej) => {
    console.log(rej);
}).finally(() => {
    console.log("calculation done");
});
//# sourceMappingURL=practice.js.map