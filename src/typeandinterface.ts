//type and interface both are like structures means we can create personalized data types using these //
//interface can be further modified after creation//
// here in this program file student and details are name of structure//
// if want to make hard coded types we have to give a key to the types //
//for example size : "large" | "small",
interface Student{
  name:string,
  class:string,
  age:number,
  istudent:boolean
}
/*  adding new field to data type created using 
interface will not throw any error 
interface Student{
marks:number
}:-no error will occur and new field  will  get added to student 
new Student
interface Student{
  name:string,
  class:string,
  age:number,
  istudent:boolean,
  marks:number
}
  */
//type cannot be further modified after creation //
type details={
    name:string,
  class:string,
  age:number,
  istudent:boolean
}
/*  adding new field to data type created using 
type alias (type) will  throw an error 
type details = {
marks:number
}:- error will occur and new field  will not  get added to details
  */

let stu1:Student={
  name:"Harsh",
  class:"12B",
  age:17,
  istudent:true
}
let stu2:details={
   name:"Harshita",
  class:"12B",
  age:18,
  istudent:false
}

function printStu(details:Student):object{
   return {
   name: details.name,
   class:details.class,
   age:details.age,
   student:details.istudent
   }
}
let getdetail=printStu(stu1);
let getdetail2=printStu(stu2);

console.log(getdetail);
console.log(getdetail2);

/* intersection which have symbol & this is used to 
add two or more interface or type together */
interface car{
  type:"Sedan"|"Suv"|"Luxury";
  mechanism : "diesel"|"petrol";
} 
interface control{
    control:"automatic"|"manual";
}
function carDekho(car:car&control){
 console.log(car.mechanism)// if you try to change value you will  see that it have both properties or keys from car and control

}

