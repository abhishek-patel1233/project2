const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const engine = require("ejs-mate");

const List = require("./views/models/listing.js");
const { faKitMedical } = require("@fortawesome/free-solid-svg-icons");

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/airbnb")
  .then(() => {
    console.log("MongoDB connected");
  }) 
  .catch((err) => { 
    console.log(err);
  });

// Port
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// View engine setup
app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home route
app.get("/", (req, res) => {
  res.send("App is running 🚀");
});

// Show all listings
app.get("/listing", async (req, res) => {
  const Lists = await List.find({});
  res.render("listing.ejs", { Lists });
});

// Show single listing
app.get("/listing/:id", async (req, res) => {
  const { id } = req.params;
  const info = await List.findById(id);
  res.render("see.ejs", { info });
});

// Server start
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
