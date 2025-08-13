class Students{
    name: string;
    age: number;
    gender: string;
    nationality: string;

    constructor(nameArg: string, ageArg: number, nationalityArg: string, genderArg?: string){
        this.name = nameArg;
        this.age = ageArg;
        this.gender = genderArg??"female";
        this.nationality = nationalityArg;
    }

    getNationality(): string{
        return this.nationality;        
    }
}

class UnderGraduates extends Students implements Iundergrad {
    batch: number;
    gpa: number; // Added gpa property to satisfy interface requirement

    constructor(batchArg: number, gpaArg: number, nameArg: string, ageArg: number, genderArg: string, nationalityArg: string) {
            
        super(nameArg, ageArg, genderArg, nationalityArg);
        this.batch = batchArg;
        this.gpa = gpaArg; 
    }
}

interface Iundergrad{
    name: string;
    age: number;
    gender: string;
    nationality: string;
    batch: number;
    gpa: number;
    getNationality(): string;
}

// create an instance of UnderGraduates
// Constructor parameters: (batch, gpa, name, age, gender, nationality)
let student_1 = new UnderGraduates(2025, 3.8, "Alice", 20, "Canadian", "female");
let student_2 = new UnderGraduates(2024, 3.5, "Bob", 19, "American", "male");
// let student_3 = new UnderGraduates(2024, 3.9, "Camilla", 19, "female", "American");
console.log(student_1, student_2);
console.log(student_1.getNationality());


