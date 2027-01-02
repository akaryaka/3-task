class User {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Employee extends User {
    course;
    constructor(name, course) {
        super(name);
        this.course = course;
    }
}
let emp = new Employee("emp", "course");
console.log(emp);
export {};
