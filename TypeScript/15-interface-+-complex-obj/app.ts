interface Event {
  name: string;
  time: {
    start: string;
    finish: string;
  };
}

interface Employee {
  name: string;
  potision: {
    name: string;
    salary: number;
  };
  addr: {
    country: string;
    city: string;
  };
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
