const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

const router = express.Router();

const SECRET = "secret123";

/* =====================
   REGISTER
===================== */
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hash = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hash
        });
        await user.save();

        res.json({ message: "User created" });
    } catch (err) {
        res.status(500).json(err);
    }
});

/* =====================
   LOGIN
===================== */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) return res.status(404).json({ message: "User not found" });

        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid)
            return res.status(400).json({ message: "Wrong password" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token, user });
    } catch (err) {
        res.status(500).json(err);
    }
});

/* =====================
   PRODUCTS
===================== */
router.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

router.post("/products", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

router.delete("/products/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

/* =====================
   ORDERS
===================== */
router.post("/orders", async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
});

router.get("/orders", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

module.exports = router;
