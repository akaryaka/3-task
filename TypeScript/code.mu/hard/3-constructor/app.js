"use strict";
class Employee {
    firstname;
    lastname;
    age;
    salary;
    constructor(firstname, lastname, age, salary) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
        this.salary = salary;
    }
}
let emp = new Employee("alex", "alexow", 25, 100000);
console.log(emp);
