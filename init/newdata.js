const mongoose = require("mongoose");
const data = require("./data.js");
const List = require("../models/listing.js");

mongoose.connect("mongodb://127.0.0.1:27017/airbnb")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

async function addData() {
    await List.deleteMany({});
    await List.insertMany(data.data);
    console.log("addData function chala ✔");
   
}

addData();
