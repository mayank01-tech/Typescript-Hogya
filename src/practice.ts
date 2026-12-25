//  this file contains practicing ts interface with promises object and array methods
interface details{
    name:string,
    age:number,
    marks:number[]
}
const student:details = {
  name: "Mayank",
  age: 18,
  marks: [85, 90, 78, 92, 88]
};


function calculateaverage(student:details):number{
let count : number = 0
let index:number = 0;
student.marks.forEach(element => {
    count= count+element;
    index++;
}
);
return count/index ;
}
let result= calculateaverage(student);
console.log(result);

function getresult(result:number):Promise<string>{
    return new Promise<string>((resolve,reject)=>{
        setTimeout(() => {
            if(result>=40){
            resolve("pass")
            }else {
                reject("fail")}
        }, 2000);
    })
}

let gettingresult = getresult(result);
gettingresult.then((resolve)=>{
    console.log(resolve);
}).catch((reject)=>{
    console.log(reject);
}).finally(()=>{
    console.log("calculation done")})
