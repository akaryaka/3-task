interface country {
  name: string;
  city: string[];
}

let country1: country = {
  name: "Russia",
  city: ["Moscow", "Omsk"],
};

console.log(country1);

export {};
