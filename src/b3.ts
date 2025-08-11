abstract class Animal {
  // Abstract method -> không có thân hàm, bắt buộc lớp con phải viết lại
  abstract makeSound(): void;

  // Method thường -> có thân hàm, lớp con dùng luôn hoặc override
  move(): void {
    console.log("Moving around...");
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Woof!");
  }

  // Không override move() -> sẽ dùng logic mặc định của lớp Animal
}

class Bird extends Animal {
  makeSound(): void {
    console.log("Tweet!");
  }

  // Override method thường để thay đổi hành vi mặc định
  move(): void {
    console.log("Flying...");
  }
}

const animals: Animal[] = [new Dog(), new Bird()];
animals.forEach(a => {
  a.makeSound(); // bắt buộc có ở lớp con
  a.move();      // có thể dùng mặc định hoặc override
});
