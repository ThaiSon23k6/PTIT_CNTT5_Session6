"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        return `Job Type: ${this.type}`;
    }
}
class PartimeJob extends Job {
    workingHour;
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return this.workingHour * 30000;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }
    calculateSalary() {
        return 10000000;
    }
}
const partTimeJob = new PartimeJob(5);
const fullTimeJob = new FulltimeJob();
console.log(partTimeJob.printType());
console.log(partTimeJob.calculateSalary());
console.log(fullTimeJob.printType());
console.log(fullTimeJob.calculateSalary());
