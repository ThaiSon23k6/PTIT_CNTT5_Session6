"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let allStudents = [];
class Classroom {
    students;
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Lớp này chưa có học sinh.");
            return;
        }
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach((s) => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    addStudentInClass(id) {
        const index = allStudents.findIndex((s) => s.getId() === id);
        if (index !== -1) {
            const student = allStudents[index];
            if (student) {
                this.addStudent(student);
                allStudents.splice(index, 1);
                console.log(`Đã thêm học sinh ${student.getName()} vào lớp.`);
            }
        }
        else {
            console.log(`Không tìm thấy học sinh với ID: ${id} trong danh sách allStudents.`);
        }
    }
}
allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Chi"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Khang"));
const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("\n--- Lớp A ---");
classA.showStudents();
console.log("\n--- Lớp B ---");
classB.showStudents();
