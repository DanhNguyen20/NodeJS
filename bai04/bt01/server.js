const path = require("path");
const express = require("express");

const renderHome = require("./views/home");
const renderAbout = require("./views/about");
const renderSkills = require("./views/skills");
const renderHobbies = require("./views/hobbies");
const renderContact = require("./views/contact");
const renderNotFound = require("./views/notFound");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).send(renderHome());
});

app.get("/about", (req, res) => {
  res.status(200).send(renderAbout());
});

app.get("/skills", (req, res) => {
  res.status(200).send(renderSkills());
});

app.get("/hobbies", (req, res) => {
  res.status(200).send(renderHobbies());
});

app.get("/contact", (req, res) => {
  res.status(200).send(renderContact());
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  res.status(200).send(renderContact({ name, email, message }));
});

app.use((req, res) => {
  res.status(404).send(renderNotFound(req.originalUrl));
});

app.listen(PORT, () => {
  console.log(`Server dang chay tai http://localhost:${PORT}`);
});