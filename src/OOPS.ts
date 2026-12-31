// hey in this file we are going to make class in typescript bby //
//class are the blueprints used to create the objects//
class  student {
    public studentName:string ="mayank";//this vairable can be accesed without any function because its public
    private studentID:number=233// this is private variable cannot be accesed outside the class but can be accesed using public methods 
    #stuis:boolean =true // private variable can also be declared using # 
    protected branch:string="computer";//this can be accesed with a class aur any inheritance of the class 
    idout(){
        return this.studentID;
    }

    isstu(){
        return this.#stuis;
    }
    
}
class branches extends student{
    getbranch(){
        return this.branch;
    }
}

let stu1= new student();
console.log(stu1.idout())
console.log(stu1.isstu())
console.log(new branches().getbranch());

// readonly value this value are readonly cant be modified in the ongoing code
 class cup{
    readonly capacity:number =250;
    constructor(capacity:number){
     this.capacity = capacity;
    }
 }

 // getter and setter this are method used to get and set values basically used for private variables//
 class chai {
    private _sugar:number=2;
    get sugarle(){
        return this._sugar;
    }
    set sugar(value:number){
        if(value>5){
            throw new Error("MAROGE KYA ITNI CHINI PIKAR")
        }
        else this._sugar=value;
    }
 }

 const modernchai=new chai();
modernchai.sugar=5;
console.log(modernchai.sugarle)

//static this is accesable with  class not object bby
class shop{
    static shopName:string= "milan ka dhaba"
}
console.log(shop.shopName);// here i haven't created any fucking new object using new keyword this variable shopname is accessable using its class name 

//abstract is used o determine that if any class inherits other class property so let the class should have the method of inherited class which is doing anything
abstract class mekyu{
    Make():void{};
}

class mebhikyu extends mekyu{
    Make(): void {
        console.log("kyu krare ho kaam bhai ")
    }
}

//composition concept  we can use other classes as type by annotating .
class heater{
    heat(){}
}
class heaterchalu{
    constructor(private heating:heater){
        console.log(this.heating.heat)
    }

}

// here i am using heater class as a type 