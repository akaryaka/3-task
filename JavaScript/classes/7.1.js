class Person {
  constructor(firstname, lastname) {
    this.firstname = firstname;
    this.lastname = lastname;
  }
  //7.2
  fullname() {
    return this.firstname + " " + this.lastname;
  }
}

const pers1 = new Person("Alex", "Shop");

console.log(pers1);
console.log(pers1.fullname());
