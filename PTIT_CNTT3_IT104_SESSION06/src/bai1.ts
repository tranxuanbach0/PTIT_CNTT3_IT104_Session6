class Employee {
  public name: string;       // public: truy cập ở mọi nơi
  protected company: string; // protected: chỉ dùng trong lớp này và lớp con
  private phone: string;     // private: chỉ dùng trong chính lớp Employee

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  public printInfo(): void {
    console.log("=== Employee Info ===");
    console.log(`Name    : ${this.name}`);
    console.log(`Company : ${this.company}`);
    console.log(`Phone   : ${this.phone}`);
  }
}

class Manager extends Employee {
  public teamSize: number;

  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }

  public override printInfo(): void {
    console.log("=== Manager Info ===");
    super.printInfo();
    console.log(`Team Size: ${this.teamSize}`);
  }

  public getCompanyLabel(): string {
    return `Manager @ ${this.company}`;
  }

}

const e1 = new Employee("Nguyen Van B", "TechCorp", "090-111-2222");
e1.printInfo();

const m1 = new Manager("Nguyen Van A", "TechCorp", "0123-456-789", 5);
m1.printInfo();

console.log(m1.getCompanyLabel());

