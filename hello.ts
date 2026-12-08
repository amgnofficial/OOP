//let enrolledStudent = [];

//enrolledStudent.push("Awa");

//console.console.log(());

class Course {
    //Attributes
    name: string;
    code: number;
    constructor(){
        this.name="Default";
        this.code=0;
    }
        //Methods
    printCourse(){
        console.log('The course name is ${this.name}');
    }
}
const webdev = new Course("Webdev");
webdev.printCourse();
