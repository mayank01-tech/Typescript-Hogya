"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// any and unknown and never
let value = "mayank";
value = 18;
value = true;
// value.toUpperCase();//here assigning not give a error but during runtime error will be there 
let newvalue = true;
newvalue = 12;
newvalue = "mayank";
if (typeof newvalue === "string") {
    console.log(newvalue.toUpperCase());
}
function checkRole(role) {
    if (role === "admin") {
        return console.log(`welcome ${role}`);
    }
    if (role === "user") {
        return console.log(`welcome ${role}`);
    }
    else
        role;
}
checkRole("admin");
//# sourceMappingURL=moretypes.js.map