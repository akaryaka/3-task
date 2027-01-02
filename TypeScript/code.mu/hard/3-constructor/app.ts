class Employee {
  firstname: string;
  lastname: string;
  age: number;
  salary: number;

  constructor(
    firstname: string,
    lastname: string,
    age: number,
    salary: number,
  ) {
    this.firstname = firstname;
    this.lastname = lastname;
    this.age = age;
    this.salary = salary;
  }
}

let emp: Employee = new Employee("alex", "alexow", 25, 100000);

console.log(emp);
