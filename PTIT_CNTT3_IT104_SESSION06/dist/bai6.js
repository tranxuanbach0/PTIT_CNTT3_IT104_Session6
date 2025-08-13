"use strict";
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    toString() {
        return `[${this.id}] ${this.name}`;
    }
}
const allStudents = [];
class Classroom {
    constructor(className) {
        this.className = className;
        this.students = [];
    }
    showStudents() {
        console.log(`== ${this.className} ==`);
        if (this.students.length === 0) {
            console.log("(Chưa có học sinh)");
            return;
        }
        this.students.forEach((st, idx) => {
            console.log(`${idx + 1}. ${st.toString()}`);
        });
    }
    addStudent(student) {
        const exists = this.students.some((s) => s.getId() === student.getId());
        if (!exists) {
            this.students.push(student);
        }
    }
    filterStudent(id) {
        return this.students.filter((s) => s.getId() === id);
    }
    addStudentInClass(studentId) {
        const index = allStudents.findIndex((s) => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        }
    }
}
allStudents.push(new Student("S001", "Nguyễn Văn A"), new Student("S002", "Trần Thị B"), new Student("S003", "Lê Văn C"), new Student("S004", "Phạm Thị D"), new Student("S005", "Hoàng Văn E"), new Student("S006", "Ngô Thị F"));
const class1 = new Classroom("Lớp 1");
const class2 = new Classroom("Lớp 2");
class1.addStudentInClass("S001");
class1.addStudentInClass("S002");
class1.a;
