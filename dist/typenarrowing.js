"use strict";
/* norrowing is a method to check the parameter type
and return the result accoridng to the type of parameter */
Object.defineProperty(exports, "__esModule", { value: true });
function dekhocar(car) {
    if (typeof car === "string") {
        return `the car name is  ${car}`;
    }
    return `car name undefined car model ${car}`;
}
console.log(dekhocar("alto"));
console.log(dekhocar(2012));
//exhaustive check //
function chaiorder(chai) {
    if (chai === "medium") {
        return `making ${chai} chai `;
    }
    if (chai === "small") {
        return `making ${chai} chai `;
    }
    if (chai === "large") {
        return `making ${chai} chai `;
    }
    return `chai order number is : #${chai}`;
}
console.log(chaiorder(11));
//# sourceMappingURL=typenarrowing.js.map