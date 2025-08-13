abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public abstract introduce(): void;
}

class Student extends Person {
  public id: string;

  constructor(name: string, id: string) {
    super(name);
    this.id = id;
  }
  public override displayInfo(): void {
    console.log(`Tên sinh viên: ${this.name}, mã sinh viên: ${this.id}`);
  }
}

class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    public override displayInfo(): void {
        console.log(`Tên giáo viên: ${this.name}, môn dạy: ${this.subject}`);
    }
}
const student = new Student("Nguyen Van C", "SV001");
const teacher = new Teacher("Tran Thi A", "Toan");


