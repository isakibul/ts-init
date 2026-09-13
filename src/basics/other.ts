type AddFn = (a: number, b: number) => number;

type UserType = {
  name: string;
  age: number;
  email: string;
  isPremium: boolean;
  printMe: () => void;
  add: AddFn;
};

const user: UserType = {
  name: "Sakibul",
  age: 30,
  email: "isakibul@example.com",
  isPremium: true,

  printMe() {},

  add(a: number, b: number): number {
    return a + b;
  },
};
