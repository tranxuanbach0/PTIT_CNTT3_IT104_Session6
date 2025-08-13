"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`${this.name} đã giảm tốc còn ${this.speed} km/h`);
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`${this.name} đã tăng tốc lên ${this.speed} km/h`);
    }
    showSpeed() {
        console.log(`${this.name} hiện đang chạy với tốc độ ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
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
