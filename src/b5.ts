interface changeSpeed {
    speedUp(implement: number): void;
    slowDown(decrement: number): void;
    stop(): void;
}

class Vehicle implements changeSpeed {
    private speed: number;

    constructor(){
        this.speed = 0;
    }

    speedUp(implement: number): void {
        if (implement > 0) {
            this.speed += implement;
            console.log("Tăng tốc");
        } else {
            console.log("Tốc độ hiện tại đang ở 0km/h");
        }
    }

    slowDown(decrement: number): void {
        if (decrement > 0 && this.speed - decrement >= 0) {
            this.speed -= decrement;
            console.log("Giảm tốc");
        } else {
            console.log("Tốc độ hiện tại đang ở 0km/h");
        }
    }

    stop(): void {
        this.speed = 0;
        console.log("Dừng xe");
    }

}

const vehicle = new Vehicle();
vehicle.stop();
vehicle.speedUp(50);
vehicle.slowDown(20);
vehicle.stop();


