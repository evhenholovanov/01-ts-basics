type Usernames = string[];
type Ratings = number[];
type Products = Product[];
type Product = {
  id: number;
  title: string;
};

const usernames: Usernames = ["alice", "bob", "charlie"];

const ratings: Ratings = [4.5, 3.8, 5];

const products: Products = [
  { id: 1, title: "Phone" },
  { id: 2, title: "Laptop" },
];

console.log("Usernames:", usernames);
console.log("Ratings:", ratings);
console.log("Products:", products);
