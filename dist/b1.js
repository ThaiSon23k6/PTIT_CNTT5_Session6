"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        return `Name: ${this.name}`;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return `Width: ${this.width}, Height: ${this.height}`;
    }
}
const rectangle = new Rectangle("MyRectangle", 10, 20);
console.log(rectangle.getName());
console.log(rectangle.getSize());
