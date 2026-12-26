//typeassertion usecase:- mostly used in env imports in production//
let response:any = "42";
let numericlength: number = (response as string).length;
console.log(numericlength) 

//example 2 //
interface book {
    name : string;
}

let bookstring = '{"name":"unix and linux"}';
let bookobject:book= JSON.parse(bookstring )as  book;
console.log(bookobject.name);
console.log(typeof bookstring);
// jsx 
// let inputElement = document.getElementById("username") as HTMLInputElement;

const data:unknown = "helo ji kaise ho";
const dataStr:string=data as string; /* the data is unknwon 
and datastr is annoted with string and accords to typescript it can 
store value of string but data is unknown so by using 
type assertion we have to forcibly tell using as syntax
that treat data as string although the actual type of 
data doesn't changes */