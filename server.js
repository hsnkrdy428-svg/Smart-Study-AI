require("dotenv").config();
const express = require("express");
const askAI = require("./chat");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/home.html");
});

app.post("/chat", async (req, res) => {
  const text = req.body.text;
  const reply = await askAI(text);
  res.send(reply);
});

app.listen(3000, () => {
  console.log("Server running http://localhost:3000");
});