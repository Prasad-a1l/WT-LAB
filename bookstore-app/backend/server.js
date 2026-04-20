const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage
let users = [];
let books = [
  { title: "Web Technology", price: 400 },
  { title: "Compiler Design", price: 500 },
  { title: "Cryptography", price: 600 },
  { title: "Artificial Intelligence", price: 700 }
];

// HOME API
app.get("/", (req, res) => {
  res.send("Online Book Store Backend Running");
});

// REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  users.push({ username, password });

  res.json({ message: "Registered Successfully" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);

  if (!user) return res.json({ message: "User not found" });

  if (user.password !== password)
    return res.json({ message: "Wrong password" });

  res.json({ message: "Login successful" });
});

// GET BOOKS (Catalogue)
app.get("/books", (req, res) => {
  res.json(books);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});