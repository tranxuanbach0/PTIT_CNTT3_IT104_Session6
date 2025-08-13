"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Tên sinh viên: ${this.name}, mã sinh viên: ${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Tên giáo viên: ${this.name}, môn dạy: ${this.subject}`);
    }
}
const student = new Student("Nguyen Van C", "SV001");
const teacher = new Teacher("Tran Thi A", "Toan");
