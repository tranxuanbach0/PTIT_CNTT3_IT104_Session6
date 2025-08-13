"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}
const myCat = new Cat("đô tốc độ");
const myDog = new Dog("neon");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
