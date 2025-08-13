class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;

    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    public slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount);
         console.log(`${this.name} đã giảm tốc còn ${this.speed} km/h`);
    }
    public speedUp(amount: number): void {
        this.speed += amount;
        console.log(`${this.name} đã tăng tốc lên ${this.speed} km/h`);
    }
    public showSpeed(): void {
        console.log(`${this.name} hiện đang chạy với tốc độ ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
  private gear: number;

  constructor(name: string, speed: number, id: string, gear: number) {
    super(name, speed, id);
    this.gear = gear;
  }

  public showInfo(): void {
    console.log("=== Thông tin xe đạp ===");
    console.log(`Tên xe: ${this.name}`);
    console.log(`Tốc độ: ${this.speed} km/h`);
    console.log(`ID: ${this.id}`);
    console.log(`Số bánh răng: ${this.gear}`);
  }
}

const myBike = new Bicycle("Xe đạp thể thao", 10, "B001", 21);

myBike.speedUp(5);
myBike.slowDown(3);
myBike.showSpeed();
myBike.showInfo();