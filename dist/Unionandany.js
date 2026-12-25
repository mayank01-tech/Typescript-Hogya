"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//union type  we can check multiple datatype on a value 
function unicheck(id) {
    return id;
}
let result = unicheck("mayank1");
console.log(result);
//making own data type using union
let apikocall = "pending";
apikocall = "fulfilled";
//any  can use whenever you don’t want a particular value to cause typechecking errors.
/*here we assuming a function named batteryConfig and assume that
battery parameter can hold any name,id,healthpecentage,quantity
or available or not boolean type value also so instead of making
a long union of multiple data  type i'll use any which tells typescript
that this parameter can hold any data type value and while checker is
checking no typerror will reflect*/
function batteryConfig(battery) {
    return battery;
}
let Aboutbattery = batteryConfig(`99.69${"%"}`);
console.log(Aboutbattery);
//# sourceMappingURL=Unionandany.js.map