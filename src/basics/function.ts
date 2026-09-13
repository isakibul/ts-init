function greet(name: string, msg = "Hello") {
  console.log(`${msg}, ${name}!`);
}

greet("Sakibul");

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(5, 5));
