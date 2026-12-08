class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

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

  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }
}

const oop = new Course();
const databases = new Course();

console.log(oop.enroll("Awa"));
console.log(oop.enroll("Mamadou"));
console.log(databases.enroll("Fatou"));

console.log("OOP count:", oop.getEnrollmentCount());
console.log("DB count:", databases.getEnrollmentCount());

console.log(oop.enroll("Awa"));

oop.closeRegistration();
console.log(oop.enroll("Ousmane"));

console.log(oop.withdraw("Mamadou"));
console.log(oop.withdraw("Mamadou"));
console.log("OOP count after withdraw:", oop.getEnrollmentCount());
