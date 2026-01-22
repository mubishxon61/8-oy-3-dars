// 1
type UnionType = string | number | boolean;
const a: UnionType = "Hello";
const b: UnionType = 42;
const c: UnionType = true;
console.log(a, b, c);

// 2
function identifyType(input: string | number): string {
  if (typeof input === "string") {
    return "Matn";
  }else {
    return "Raqam";
  }
}
console.log(identifyType("Salom")); 


// 3
type Person ={
  id: number;
  name: string;
  age: number;
}
const user: Person = {
  id: 1,
  name: "Mubina",
  age: 16
};
console.log(user);


// 4
interface User{
  id: number;
  name: string;
  age?: number;
}
const user1: User={
  id: 2,
  name: "Mubina"
};

const user2: User={
  id: 3,
  name: "Mubina",
  age: 16
}

console.log(user1);
console.log(user2);


// 5
const tuple: [number, string] = [1, "hello"]
console.log(tuple);

// 6
type TArray = number[];
const numbers1: TArray = [1, 2, 3, 4, 5];
const numbers2: Array<number> = [1, 2, 3];
console.log(numbers2);
console.log(numbers1);

// 7
enum Role {
  Admin,
  User,
  Guest,
}
const myRole: Role = Role.Admin;
console.log(myRole);

enum Status {
  Success = "SUCCESS",
  Error = "ERROR",
  Loading = "LOADING"
}
const status: Status = Status.Success 
console.log(status);
