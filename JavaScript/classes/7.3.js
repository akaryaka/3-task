class Animal {
  constructor(sound, name) {
    this.sound = sound;
    this.name = name;
  }

  fullValue() {
    return `Животное зовут${this.name}. Это животное издает звук ${this.sound}`;
  }
}

Animal.prototype.color;

const cat = new Animal("meow", "cat");
cat.color = "brown";
console.log(cat);

console.log(cat.fullValue());
