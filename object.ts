type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const user: User = {
  id: 7463,
  name: "Sakibul Islam",
  email: "isakibul108@gmail.com",
  isActive: true,
};

function printUser(user: User) {
  console.log(`${user.name} - ${user.email}`);
}

printUser(user);

type Address = {
  city: string;
  country: string;
};

type Skill = {
  name: string;
  level: "beginner" | "intermediate" | "advanced";
};

type Company = {
  name: string;
  role: string;
  salary: string | null;
};

type Social = {
  github: string;
  linkedin: string | null;
};

type Person = {
  id: number;
  name: string;
  isActive: boolean;
  address: Address;
  skills: Skill[];
  company: Company;
  social: Social;
};

const person: Person = {
  id: 101,
  name: "Sakib",
  isActive: true,

  address: {
    city: "Dhaka",
    country: "Bangladesh",
  },

  skills: [
    {
      name: "TypeScript",
      level: "beginner",
    },
    {
      name: "JavaScript",
      level: "advanced",
    },
  ],

  company: {
    name: "BeeByte Technology",
    role: "Frontend Developer",
    salary: null,
  },

  social: {
    github: "https://github.com/sakib",
    linkedin: null,
  },
};
