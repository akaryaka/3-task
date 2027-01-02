class Student {
    name = "Vova";
    age = 34;
    getProp() {
        return this.name + ", " + this.age;
    }
    setProp(name, age) {
        this.name = name;
        this.age = age;
    }
}
let student = new Student();
console.log(student);
export {};
