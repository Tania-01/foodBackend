const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
    res.send("Backend працює 🚀");
});
const controller = require("./controler");

app.use("/api", controller);


// CONNECT MONGO
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("☁️ MongoDB Atlas підключено");

        app.listen(process.env.PORT || 3002, () => {
            console.log("Server running");
        });
    })
    .catch((err) => console.log(err));
