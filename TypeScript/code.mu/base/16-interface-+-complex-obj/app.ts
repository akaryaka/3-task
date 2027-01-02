interface Time {
  start: string;
  finish: string;
}

interface Potision {
  name: string;
  salary: number;
}

interface Addr {
  country: string;
  city: string;
}

interface Event {
  name: string;
  time: Time;
}

interface Employee {
  name: string;
  potision: Potision;
  addr: Addr;
}

let event: Event = {
  name: "my new event",
  time: {
    start: "2025-11-01",
    finish: "2025-12-31",
  },
};

let employee: Employee = {
  name: "andrew",
  potision: {
    name: "programmer",
    salary: 1000,
  },
  addr: {
    country: "belarus",
    city: "minsk",
  },
};

console.log(event);
console.log(employee);

export {};
