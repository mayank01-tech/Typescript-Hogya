// here i ma making a inline annotation for object car 
let car:{name:string;
    isNew:boolean}={
    name:"grand vitara",
    isNew:true
}
console.log(car.isNew);

/*duck typing :TypeScript checks an object's structure (properties and their types), rather than its name or where it came from.
In simple words: If an object has the required properties and types, TypeScript considers it compatible. */

type Chips ={
    brandName:string;
    flavour:string;
    price:number
}

let  bigchips = {
       brandName:"haldiram",
       flavour:"lemon",
       price:50,
       size:"100gm"
}

let chips:Chips = bigchips;

//------------------utility types------------//

//Partial<t> utility type
/* this utlity type create a partiality which means
that all properties in type structure are not important 
to be assigned it can contain partial property
of that type which is written in this syntax
Partial<type/interface>*/
type chai = {
    name:string;
    price:number
}

let chaikesi = (orders:Partial<chai>)=>{
    console.log(orders);
}
chaikesi({name:"masala"});

/*Required<t> utility type 
this type ensures that what ever type structure is written
in the syntax Required<type/interface> this says that all
properties in this are necessary to be asigned whether 
it is properties are defined optional in the structures*/
interface notebook {
    name?:string;
    sub?:string
} 

let firstbook = (book : Required<notebook>)=>{
    console.log(book.name);
}
firstbook({name:"flamingo",sub:"english"});

/* Pick<t> this utlity type says just write in syntax
what property you want in your newone from existing structure*/
type Chai = {
    name :string;
    price:number;
    secretmasala:string
}

let newchai = (order:Pick<Chai,"name"|"price">)=>{
    console.log(order.name)
}

//so this is utlity help mme fucking pick chai structure two properties//

/*omit<t> now what this utility says they say's
bro i am just reverse of pick if pick helps you  to extract
property froma any structure then i'll help you 
to remove or hide any property from the structure */
//using strucuture of Chai //
let masalanhibtaunga = (wish:Omit<Chai,"secretmasala">)=>{
console.log(wish.name)// no suggestion for secret masala bcz its hided using Omit utlity type//
}

// extend  is just like intersection which helps us to merge two different structures with eaxh other

// for example

interface note extends notebook{
    price:number;
}
function booki(book:note){
    console.log(book.price);
}