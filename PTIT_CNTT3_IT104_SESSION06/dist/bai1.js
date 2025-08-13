"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log("=== Employee Info ===");
        console.log(`Name    : ${this.name}`);
        console.log(`Company : ${this.company}`);
        console.log(`Phone   : ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log("=== Manager Info ===");
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
    getCompanyLabel() {
        return `Manager @ ${this.company}`;
    }
}
const e1 = new Employee("Nguyen Van B", "TechCorp", "090-111-2222");
e1.printInfo();
const m1 = new Manager("Nguyen Van A", "TechCorp", "0123-456-789", 5);
m1.printInfo();
console.log(m1.getCompanyLabel());
