interface IAnimal {
  name: string;
  age: number;
  category: string;
  sound(): void;
  getDetail(): void;
  move(): void;
  feed(): void;
}

abstract class Animal implements IAnimal {
  name: string;
  age: number;
  category: string;
  foodType: string;
  constructor(name: string, age: number, category: string, foodType: string) {
    this.name = name;
    this.age = age;
    this.category = category;
    this.foodType = foodType;
  }
  sound(): string {
    return "Âm thanh động vật";
  }
  getDetail(): string {
    return `name: ${this.name}, age: ${this.age}, category: ${this.category}, foodType: ${this.foodType}`;
  }
  abstract move(): void;
  feed(): void {
    console.log("Ăn");
  }
}

class Mamal extends Animal {
  private furColor: string;
  move(): void {
    console.log("Chạy");
  }
  constructor(name: string, age: number, category: string, foodType: string, furColor: string) {
    super(name, age, category, foodType);
    this.furColor = furColor;
  }
}

class Bird extends Animal {
  private wingSpan: string;
  move(): void {
    console.log("Bay");
  }
  constructor(name: string, age: number, category: string, foodType: string, wingSpan: string) {
    super(name, age, category, foodType);
    this.wingSpan = wingSpan;
  }
}

class Reptile extends Animal {
  move(): void {
    console.log("Bò");
  }
  constructor(name: string, age: number, category: string, foodType: string) {
    super(name, age, category, foodType);
  }
}


