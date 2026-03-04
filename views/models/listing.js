const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
    title: String,
    price: Number,
    location: String,
    country: String
});

const List = mongoose.model("List", listingSchema);

module.exports = List;
