class User {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Employee extends User {
  course: string;

  constructor(name: string, course: string) {
    super(name);
    this.course = course;
  }
}

let emp: Employee = new Employee("emp", "course");

console.log(emp);

export {};
