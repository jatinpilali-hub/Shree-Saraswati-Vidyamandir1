const express = require("express");
const router = express.Router();
const bycrypt = require("bcryptjs");
const User = require("./../models/User.Model");
const jwt = require("jsonwebtoken");

//  register Router
// Post
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ status: "N", message: "All fields are required" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ status: "N", message: "User already exists" });
    }
    const hashedPassword = await bycrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    return res
      .status(201)
      .json({ status: "Y", message: "User registered successfully" });
  } catch (error) {
    console.log(error);

    return res

      .status(500)

      .json({ status: "N", error: `Internal Server Error: ${error}` });
  }
});

// login Router
//Post
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ status: "N", message: "All fields are required" });
    }
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res
        .status(400)
        .json({ status: "N", message: "Invalid email or password" });
    }
    const isvalidPassword = await bycrypt.compare(
      password,
      existingUser.password
    );
    if (!isvalidPassword) {
      return res
        .status(400)
        .json({ status: "N", message: "Invalid email or password" });
    }
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
        name: existingUser.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res
      .status(201)
      .json({
        status: "Y",
        message: "login successful",
        token,
        user: {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
        },
      });
  } catch (error) {
    console.log(error);

    return res

      .status(500)

      .json({ status: "N", error: `Internal Server Error: ${error}` });
  }
});

module.exports = router;
