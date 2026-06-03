const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: String,
    items: Array,
    total: String,
    status: { type: String, default: "Очікує" }
});

module.exports = mongoose.model("Order", orderSchema);
