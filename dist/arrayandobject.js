"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// annotating type of array
let dekhonum = [1, 2, 3, 4, 35, 232];
console.log(dekhonum);
//second method to  annotate array //
let dekhostring = ["mayank", "nandini", "pooja", "amit", "Santosh", "yogesh", "neetu", "sushant"];
console.log(dekhostring);
// readonly array this array can be declared but could'nt be modified using array manipulation//
let name = ["mayank"];
// multidimensional array means having array inside an array //
let rating = [[1, 2, 3], [2, 3, 4]];
//annotating type of object
function Person(person) {
    return `The name of person is ${person.name} and age of person is ${person.age}`;
}
let Personinfo = (Person({ name: "Mayank", age: 18 }));
console.log(Personinfo);
// optional properties in object
/*here the function designation accept a parameter which is object
and the object have two value in which the post one is optional as
i have used ? there this question mark enables optional properties */
function Designation(person) {
    return person.post !== undefined ? `Person name ${person.name} and person post is  ${person.post}` : `person name is ${person.name} and his post is unavailable `;
}
let Designationinfo = (Designation({ name: "Arjun kumar" }));
let Designationinfo2 = (Designation({ name: "Sunny Naidu ", post: "ACP" }));
console.log(Designationinfo);
console.log(Designationinfo2);
//# sourceMappingURL=arrayandobject.js.map