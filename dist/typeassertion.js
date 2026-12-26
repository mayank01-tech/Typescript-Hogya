"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//typeassertion usecase:- mostly used in env imports in production//
let response = "42";
let numericlength = response.length;
console.log(numericlength);
let bookstring = '{"name":"unix and linux"}';
let bookobject = JSON.parse(bookstring);
console.log(bookobject.name);
console.log(typeof bookstring);
// jsx 
// let inputElement = document.getElementById("username") as HTMLInputElement;
const data = "helo ji kaise ho";
const dataStr = data; /* the data is unknwon
and datastr is annoted with string and accords to typescript it can
store value of string but data is unknown so by using
type assertion we have to forcibly tell using as syntax
that treat data as string although the actual type of
data doesn't changes */
//# sourceMappingURL=typeassertion.js.map