class Student {
  private id: string;
  private name: string;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public setId(id: string): void {
    this.id = id;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public toString(): string {
    return `[${this.id}] ${this.name}`;
  }
}

const allStudents: Student[] = [];

class Classroom {
  public students: Student[] = [];

  constructor(public className: string) {}

  public showStudents(): void {
    console.log(`== ${this.className} ==`);
    if (this.students.length === 0) {
      console.log("(Chưa có học sinh)");
      return;
    }
    this.students.forEach((st, i) => console.log(`${i + 1}. ${st.toString()}`));
  }

  public addStudent(student: Student): void {
    const exists = this.students.some((s) => s.getId() === student.getId());
    if (!exists) this.students.push(student);
  }

  public filterStudent(id: string): Student[] {
    return this.students.filter((s) => s.getId() === id);
  }

  public addStudentInClass(studentId: string): void {
    const idx = allStudents.findIndex((s) => s.getId() === studentId);
    if (idx !== -1) {
      this.students.push(allStudents[idx]);
      allStudents.splice(idx, 1);
    }
  }

  public removeStudent(studentId: string): void {
    const idx = this.students.findIndex((s) => s.getId() === studentId);
    if (idx !== -1) {
      allStudents.push(this.students[idx]);
      this.students.splice(idx, 1);
    }
  }

  public editStudent(studentId: string, newId?: string, newName?: string): void {
    const st = this.students.find((s) => s.getId() === studentId);
    if (!st) return;
    if (typeof newId === "string" && newId.trim() !== "") st.setId(newId);
    if (typeof newName === "string" && newName.trim() !== "") st.setName(newName);
  }
}

allStudents.push(
  new Student("S001", "Nguyễn Văn A"),
  new Student("S002", "Trần Thị B"),
  new Student("S003", "Lê Văn C"),
  new Student("S004", "Phạm Thị D"),
  new Student("S005", "Hoàng Văn E"),
  new Student("S006", "Ngô Thị F")
);

const class1 = new Classroom("Lớp 1");
const class2 = new Classroom("Lớp 2");

class1.addStudentInClass("S001");
class1.addStudentInClass("S002");
class1.addStudentInClass("S003");
class2.addStudentInClass("S004");
class2.addStudentInClass("S005");
class2.addStudentInClass("S006");

class1.showStudents();
class2.showStudents();

class1.removeStudent("S002");
class1.showStudents();
console.log("== Tất cả học sinh ==");
allStudents.forEach((s, i) => console.log(`${i + 1}. ${s.toString()}`));

class2.editStudent("S006", "S016", "Ngô Minh F");
class2.showStudents();
