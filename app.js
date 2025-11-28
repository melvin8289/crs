const express = require("express");
const path = require("path");

const app = express();

// Set view engine
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/profile", (req, res) => {
  res.render("profile");
});
app.get("/notify", (req, res) => {
  res.render("notify");
});

app.get("/moreinfo", (req, res) => {
  res.render("moreinfo");
});


// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
