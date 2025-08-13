abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public abstract makeSound(): void;
    public printName(): void {
        console.log(`Tên: ${this.name}`);
    }
}
class Cat extends Animal {
  public makeNoise(): void {
    console.log("meo meo");
  }
}
class Dog extends Animal {
  public makeNoise(): void {
    console.log("gâu gâu");
  }
}
const myCat: Animal = new Cat("đô tốc độ");
const myDog: Animal = new Dog("neon");

myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
