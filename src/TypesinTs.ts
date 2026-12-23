//type inference in this typescript understand the data type by its own //

let username="Mayank";
console.log(username);

// type anotation in this we have to tell  the typescript about the data type of code//
function greet(person:string):string{
    return `Hello Mr/Mrs ${person}`;
}
let name:string="Mayank";
console.log(greet(name));