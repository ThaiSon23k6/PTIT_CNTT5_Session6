"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor() {
        this.speed = 0;
    }
    speedUp(implement) {
        if (implement > 0) {
            this.speed += implement;
            console.log("Tăng tốc");
        }
        else {
            console.log("Tốc độ hiện tại đang ở 0km/h");
        }
    }
    slowDown(decrement) {
        if (decrement > 0 && this.speed - decrement >= 0) {
            this.speed -= decrement;
            console.log("Giảm tốc");
        }
        else {
            console.log("Tốc độ hiện tại đang ở 0km/h");
        }
    }
    stop() {
        this.speed = 0;
        console.log("Dừng xe");
    }
}
const vehicle = new Vehicle();
vehicle.stop();
vehicle.speedUp(50);
vehicle.slowDown(20);
vehicle.stop();
