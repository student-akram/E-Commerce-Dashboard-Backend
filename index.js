const express = require("express");
const mongoose = require("mongoose"); // Mongoose for Atlas
const Customer = require("./db/Customers");
const Product = require("./db/Product");

const app = express();
const cors = require("cors");
app.use(cors());
app.use(cors({
    origin: "*", // or "*" for testing
    methods: ["GET", "POST", "PUT", "DELETE"],
}));
app.use(express.json()); // Middleware for JSON parsing

// ===== MongoDB Atlas Connection =====
const url = "mongodb+srv://akramshaik2004:Saleem%40123@e-commerce-dashboard.58wq6co.mongodb.net/e-commerce-dashboard?retryWrites=true&w=majority";
mongoose.connect(url)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch(err => console.error("MongoDB connection error:", err));

// ===== Routes =====

// Signup route
app.post("/signup", async (req, resp) => {
    const { name, email, password } = req.body;

    const existingUser = await Customer.findOne({ name, email, password });
    if (existingUser) {
        return resp.status(400).json({ error: "User already exists. Please login." });
    }

    const customer = new Customer(req.body);
    const result = await customer.save();
    resp.send(result);
});

// Login route
app.post("/login", async (req, resp) => {
    let user = await Customer.findOne(req.body);
    if (user) {
        resp.send(user);
    } else {
        resp.status(404).send({ error: "User not found" });
    }
});

// Add product
app.post('/add-product', async (req, resp) => {
    let product = new Product(req.body);
    let result = await product.save();
    resp.send(result);
});

// Get all products
app.get('/products', async (req, resp) => {
    let products = await Product.find();
    if (products.length > 0) {
        resp.send(products);
    } else {
        resp.send({ result: "No Products found" });
    }
});

// Delete product
app.delete('/product/:id', async (req, resp) => {
    const result = await Product.deleteOne({ _id: req.params.id });
    resp.send(result);
});

// Get product by id
app.get('/product/:id', async (req, resp) => {
    let result = await Product.findOne({ _id: req.params.id });
    if (result) {
        resp.send(result);
    } else {
        resp.send({ result: "No record found" });
    }
});

// Update product
app.put("/product/:id", async (req, resp) => {
    let result = await Product.updateOne({ _id: req.params.id }, { $set: req.body });
    resp.send(result);
});

// Search product
app.get('/search/:key', async (req, resp) => {
  const key = req.params.key;

  // Build regex for string fields
  const regex = new RegExp(key, "i");

  // Build query
  let query = {
    $or: [
      { name: regex },
      { category: regex },
      { company: regex }
    ]
  };

  // If key is a number, also check numeric fields
  if (!isNaN(key)) {
    query.$or.push({ price: Number(key) });
  }

  try {
    let result = await Product.find(query);
    resp.send(result);
  } catch (err) {
    console.error(err);
    resp.status(500).send({ error: "Search failed" });
  }
});

// Start server
app.listen(7000, () => {
    console.log("Server running on port 7000");
});
