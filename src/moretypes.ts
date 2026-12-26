// any and unknown and never
let value:any="mayank";
value=18;
value=true;
// value.toUpperCase();//here assigning not give a error but during runtime error will be there 

let newvalue:unknown=true;
newvalue=12;
newvalue="mayank";
if(typeof newvalue === "string"){
   console.log(newvalue.toUpperCase()); 
}
/*never handles impossible cases or we can say that it helps
us to handle obvious cases for ex assume there's a \
team working on the same project and like one person
annoted a role named superAdmin now what the other person
who is writing the function check role will miss the 
annoted type superAdmin to handle so to check it we just 
write a variable name and when we hover on it if
any type is remaining to be handled so it prevents the 
obvious error which will be goign to happen if superAdmin
is not handled using condition */
type Role = "admin" | "user" ;
function checkRole(role:Role):void{
    if(role === "admin"){
       return console.log(`welcome ${role}`);
    }
    if(role === "user"){
       return console.log(`welcome ${role}`);
    }
    role;
     
} 
checkRole("admin");