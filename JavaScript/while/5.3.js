let mywork = [];

for (let i = 1; i <= 10; i++) {
  let status;

  i % 2 == 1 ? (status = true) : (status = false);

  let obj = {
    name: `Lesson ${i}`,
    status: status,
  };

  mywork.push(obj);
}

console.log(mywork);
