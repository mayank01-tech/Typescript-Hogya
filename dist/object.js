"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// here i ma making a inline annotation for object car 
let car = {
    name: "grand vitara",
    isNew: true
};
console.log(car.isNew);
let bigchips = {
    brandName: "haldiram",
    flavour: "lemon",
    price: 50,
    size: "100gm"
};
let chips = bigchips;
let chaikesi = (orders) => {
    console.log(orders);
};
chaikesi({ name: "masala" });
let firstbook = (book) => {
    console.log(book.name);
};
firstbook({ name: "kali raat", sub: "english" });
//# sourceMappingURL=object.js.map