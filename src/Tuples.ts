// tuples are more likely an array and the thing is that it can store multiple data types values in them
//and they can be further modified 
let chaituple:[string,number]=["masala",20]

//tuples with name 
let post:[name:string,id:number]=["mayank",20]

//readonly tuples these can only be readed //
let yelo:readonly [name:string,price:number] =["i am well",20];
// yelo.push("")if i try to push new value in it will give an error as tuple is only readonly


// notes the positions are fixed no changes to position in indexes of tuple 
// means if string in tuple is annotated first then the data tuple should have string in the first
