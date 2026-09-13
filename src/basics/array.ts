type Human = {
  name: string;
  age: number;
};

const human: Human[] = [
  {
    name: "Sakib",
    age: 30,
  },
  {
    name: "Maruf",
    age: 20,
  },
];

// Tuple - fixed length
type P2 = [string, string];

const p2: P2 = ["Sakibul", "Islam"];

enum Theme {
  Light = "light",
  Dark = "dark",
  System = "system",
}

const myTheme: Theme = Theme.Dark;
