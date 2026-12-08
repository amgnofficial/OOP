class Course {
  capacity = 30;
  enrolledStudents: string[] = [];
  registrationOpen = true;

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  enroll(student: string): boolean {
    if (!this.registrationOpen) return false;
    if (this.enrolledStudents.length >= this.capacity) return false;
    if (this.enrolledStudents.includes(student)) return false;
    this.enrolledStudents.push(student);
    return true;
  }

  withdraw(student: string): boolean {
    const pos = this.enrolledStudents.indexOf(student);
    if (pos < 0) return false;
    this.enrolledStudents.splice(pos, 1);
    return true;
  }
}

const oop = new Course();
const databases = new Course();

console.log(oop.capacity, databases.capacity);

console.log(oop.enroll("Awa"));
console.log(oop.enroll("Mamadou"));
console.log(databases.enroll("Fatou"));

console.log(oop.enrolledStudents);
console.log(databases.enrolledStudents);

console.log(oop.enroll("Awa"));

oop.closeRegistration();
console.log(oop.enroll("Ousmane"));

console.log(oop.withdraw("Mamadou"));
console.log(oop.withdraw("Mamadou"));
