"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    age;
    category;
    foodType;
    constructor(name, age, category, foodType) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.foodType = foodType;
    }
    sound() {
        return "Âm thanh động vật";
    }
    getDetail() {
        return `name: ${this.name}, age: ${this.age}, category: ${this.category}, foodType: ${this.foodType}`;
    }
    feed() {
        console.log("Ăn");
    }
}
class Mamal extends Animal {
    furColor;
    move() {
        console.log("Chạy");
    }
    constructor(name, age, category, foodType, furColor) {
        super(name, age, category, foodType);
        this.furColor = furColor;
    }
}
class Bird extends Animal {
    wingSpan;
    move() {
        console.log("Bay");
    }
    constructor(name, age, category, foodType, wingSpan) {
        super(name, age, category, foodType);
        this.wingSpan = wingSpan;
    }
}
class Reptile extends Animal {
    move() {
        console.log("Bò");
    }
    constructor(name, age, category, foodType) {
        super(name, age, category, foodType);
    }
}
