"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        const area = (Math.PI * this.radius * this.radius).toFixed(2);
        return parseFloat(area);
    }
    calculatePerimeter() {
        const perimeter = (2 * Math.PI * this.radius).toFixed(2);
        return parseFloat(perimeter);
    }
}
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const shapes = [
    new Circle(5),
    new Rectangle(10, 20)
];
shapes.forEach(shape => {
    console.log(`Area: ${shape.calculateArea()}`);
    console.log(`Perimeter: ${shape.calculatePerimeter()}`);
});
