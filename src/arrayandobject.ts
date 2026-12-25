// annotating type of array
let dekhonum:number[]=[1,2,3,4,35,232];
console.log(dekhonum);
let dekhostring:string[]=["mayank","nandini","pooja","amit","Santosh","yogesh","neetu","sushant"];
console.log(dekhostring);

//annotating type of object
function Person(person:{name:string;age:number}):string{
 return `The name of person is ${person.name} and age of person is ${person.age}`;
}
let Personinfo:string=(Person({name:"Mayank",age:18}));
console.log(Personinfo);

// optional properties in object
/*here the function designation accept a parameter which is object 
and the object have two value in which the post one is optional as
i have used ? there this question mark enables optional properties */
function Designation(person:{name:string;post?:string}):string{
  return person.post!==undefined? `Person name ${person.name} and person post is  ${person.post}`:`person name is ${person.name} and his post is unavailable `;
}
let Designationinfo:string=(Designation({name:"Arjun kumar"}));
let Designationinfo2:string=(Designation({name:"Sunny Naidu ",post:"ACP"}));

console.log(Designationinfo);
console.log(Designationinfo2);

