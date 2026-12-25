"use strict";
//type inference in this typescript understand the data type by its own //
Object.defineProperty(exports, "__esModule", { value: true });
let username = "Mayank";
console.log(username);
// type annotation in this we have to tell  the typescript about the data type of code//
function greet(person) {
    return `Hello Mr/Mrs ${person}`;
}
let nameofperson = "Mayank";
console.log(greet(nameofperson));
//# sourceMappingURL=TypesinTS.js.map