var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Students = /** @class */ (function () {
    function Students(nameArg, ageArg, nationalityArg, genderArg) {
        this.name = nameArg;
        this.age = ageArg;
        this.gender = genderArg !== null && genderArg !== void 0 ? genderArg : "female";
        this.nationality = nationalityArg;
    }
    Students.prototype.getNationality = function () {
        return this.nationality;
    };
    return Students;
}());
var UnderGraduates = /** @class */ (function (_super) {
    __extends(UnderGraduates, _super);
    function UnderGraduates(batchArg, gpaArg, nameArg, ageArg, genderArg, nationalityArg) {
        var _this = _super.call(this, nameArg, ageArg, genderArg, nationalityArg) || this;
        _this.batch = batchArg;
        _this.gpa = gpaArg;
        return _this;
    }
    return UnderGraduates;
}(Students));
// create an instance of UnderGraduates
// Constructor parameters: (batch, gpa, name, age, gender, nationality)
var student_1 = new UnderGraduates(2025, 3.8, "Alice", 20, "Canadian", "female");
var student_2 = new UnderGraduates(2024, 3.5, "Bob", 19, "American", "male");
// let student_3 = new UnderGraduates(2024, 3.9, "Camilla", 19, "female", "American");
console.log(student_1, student_2);
console.log(student_1.getNationality());
