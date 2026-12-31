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
firstbook({ name: "flamingo", sub: "english" });
let newchai = (order) => {
    console.log(order.name);
};
//so this is utlity help mme fucking pick chai structure two properties//
/*omit<t> now what this utility says they say's
bro i am just reverse of pick if pick helps you  to extract
property froma any structure then i'll help you
to remove or hide any property from the structure */
//using strucuture of Chai //
let masalanhibtaunga = (wish) => {
    console.log(wish.name); // no suggestion for secret masala bcz its hided using Omit utlity type//
};
function booki(book) {
    console.log(book.price);
}
//# sourceMappingURL=object.js.map