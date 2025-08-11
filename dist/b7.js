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
    setId(newId) {
        this.id = newId;
    }
    setName(newName) {
        this.name = newName;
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
    removeStudent(id) {
        const index = this.students.findIndex((s) => s.getId() === id);
        if (index === -1) {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp để xóa.`);
            return;
        }
        const removed = this.students.splice(index, 1)[0];
        if (removed) {
            allStudents.push(removed);
            console.log(`Đã xóa học sinh ${removed.getName()} (ID ${removed.getId()}) khỏi lớp và đưa vào allStudents.`);
        }
    }
    editStudent(id, payload) {
        const stu = this.students.find((s) => s.getId() === id);
        if (!stu) {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp để sửa.`);
            return;
        }
        if (typeof payload.name === "string") {
            stu.setName(payload.name);
        }
        if (typeof payload.newId === "number") {
            stu.setId(payload.newId);
        }
        console.log(`Đã cập nhật học sinh ID ${id}.`);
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
console.log("\n[Remove] Lớp A: xóa ID = 2");
classA.removeStudent(2);
console.log("[Add] Lớp B: thêm lại ID = 2 từ allStudents");
classB.addStudentInClass(2);
console.log("\n[Edit] Lớp B: sửa tên ID = 5 -> 'Hà (đã sửa)'");
classB.editStudent(5, { name: "Hà (đã sửa)" });
console.log("[Edit] Lớp B: đổi ID = 4 -> 40 và tên -> 'Dũng (40)'");
classB.editStudent(4, { newId: 40, name: "Dũng (40)" });
console.log("\n--- Lớp A (sau thay đổi) ---");
classA.showStudents();
console.log("\n--- Lớp B (sau thay đổi) ---");
classB.showStudents();
