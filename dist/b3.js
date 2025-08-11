"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    // Method thường -> có thân hàm, lớp con dùng luôn hoặc override
    move() {
        console.log("Moving around...");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}
class Bird extends Animal {
    makeSound() {
        console.log("Tweet!");
    }
    // Override method thường để thay đổi hành vi mặc định
    move() {
        console.log("Flying...");
    }
}
const animals = [new Dog(), new Bird()];
animals.forEach(a => {
    a.makeSound(); // bắt buộc có ở lớp con
    a.move(); // có thể dùng mặc định hoặc override
});
