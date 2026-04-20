const express = require('express')
const path = require('path')
const app = express()
const port = 3000
const mongoose = require("mongoose")

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/authDB")

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String
})

const User = mongoose.model("User", userSchema);

app.post("/login", async (req, res) => {
  const email = req.body.email.trim();
  const password = req.body.password.trim();

  const cred = await User.findOne({ email,password });

  if (cred) {
    res.send("Login successful");
  } else {
    res.send("Invalid credentials");
  }
});

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.send("User already exists");
  }

  const newUser = new User({ username, email, password });
  await newUser.save();

  res.send("Signup successful");
});

app.use(express.static("public"));

app.listen(port, () => {
  console.log(`Voltex Sports listening on port ${port}`)
})
