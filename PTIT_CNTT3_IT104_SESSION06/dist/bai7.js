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
    setId(id) {
        this.id = id;
    }
    setName(name) {
        this.name = name;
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
        this.students.forEach((st, i) => console.log(`${i + 1}. ${st.toString()}`));
    }
    addStudent(student) {
        const exists = this.students.some((s) => s.getId() === student.getId());
        if (!exists)
            this.students.push(student);
    }
    filterStudent(id) {
        return this.students.filter((s) => s.getId() === id);
    }
    addStudentInClass(studentId) {
        const idx = allStudents.findIndex((s) => s.getId() === studentId);
        if (idx !== -1) {
            this.students.push(allStudents[idx]);
            allStudents.splice(idx, 1);
        }
    }
    removeStudent(studentId) {
        const idx = this.students.findIndex((s) => s.getId() === studentId);
        if (idx !== -1) {
            allStudents.push(this.students[idx]);
            this.students.splice(idx, 1);
        }
    }
    editStudent(studentId, newId, newName) {
        const st = this.students.find((s) => s.getId() === studentId);
        if (!st)
            return;
        if (typeof newId === "string" && newId.trim() !== "")
            st.setId(newId);
        if (typeof newName === "string" && newName.trim() !== "")
            st.setName(newName);
    }
}
allStudents.push(new Student("S001", "Nguyễn Văn A"), new Student("S002", "Trần Thị B"), new Student("S003", "Lê Văn C"), new Student("S004", "Phạm Thị D"), new Student("S005", "Hoàng Văn E"), new Student("S006", "Ngô Thị F"));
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
