/*enum is a another type of type structing which is used to restrict the choices
in your codebase for the user for example let create an enum cupsize which have three
different cupsizes so that user can use the cupsize present in enum 
not according to their choice*/
enum CupSize{
    LARGE,
    MEDIUM,
    SMALL
}
//here choices for cupsizes are restricted using enum
let cup = CupSize.LARGE

// autoincrement enum //
enum series{
    FIRST = 1,
    SECOND,// autoincrement automatically increases the series 
    THIRD
}
console.log(series.THIRD)

//heterogenous enum refers to those enums which have more than one data type  //
enum hetero{
    PENDING =1,
    NAME="mayank"
}