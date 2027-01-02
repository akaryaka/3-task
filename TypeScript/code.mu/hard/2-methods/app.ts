class Student {
  name: string = "Vova";
  age: number = 34;

  getProp(): string {
    return this.name + ", " + this.age;
  }

  setProp(name: string, age: number): void {
    this.name = name;
    this.age = age;
  }
}

let student: Student = new Student();
console.log(student); // получаем название класса и свойства

export {};
