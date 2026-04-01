const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("./db.sqlite");

// Create table
db.run(`CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price INTEGER
)`);

// Insert only if empty (duplicate avoid)
db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
  if (row.count === 0) {
    db.run(`INSERT INTO products (name, price) VALUES 
      ('Milk', 50), 
      ('Bread', 30), 
      ('Eggs', 70)
    `);
  }
});

// ✅ ROOT route
app.get("/", (req, res) => {
  res.send("Welcome to PickaShop Lite 🚀");
});

// ✅ Products route
app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    res.json(rows);
  });
});

// ✅ Order route
app.post("/order", (req, res) => {
  res.json({ message: "Order placed successfully!" });
});

// ✅ LAST me listen
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
