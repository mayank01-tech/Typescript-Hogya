"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*enum is a another type of type structing which is used to restrict the choices
in your codebase for the user for example let create an enum cupsize which have three
different cupsizes so that user can use the cupsize present in enum
not according to their choice*/
var CupSize;
(function (CupSize) {
    CupSize[CupSize["LARGE"] = 0] = "LARGE";
    CupSize[CupSize["MEDIUM"] = 1] = "MEDIUM";
    CupSize[CupSize["SMALL"] = 2] = "SMALL";
})(CupSize || (CupSize = {}));
//here choices for cupsizes are restricted using enum
let cup = CupSize.LARGE;
// autoincrement enum //
var series;
(function (series) {
    series[series["FIRST"] = 1] = "FIRST";
    series[series["SECOND"] = 2] = "SECOND";
    series[series["THIRD"] = 3] = "THIRD";
})(series || (series = {}));
console.log(series.THIRD);
//heterogenous enum refers to those enums which have more than one data type  //
var hetero;
(function (hetero) {
    hetero[hetero["PENDING"] = 1] = "PENDING";
    hetero["NAME"] = "mayank";
})(hetero || (hetero = {}));
//# sourceMappingURL=enum.js.map