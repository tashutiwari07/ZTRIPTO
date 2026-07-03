import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";   

const router = express.Router();

// 🔐 REGISTER
router.post("/register", async (req, res) => {
  console.log("API HIT ✅");  

  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword  
    });

    const savedUser = await user.save();
    res.json(savedUser);

  } catch (err) {
    res.status(500).json(err);
  }
});


// 🔑 LOGIN //
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send("Invalid password");
    }

    const token = jwt.sign({ id: user._id }, "secretkey");

    res.send({ message: "Login successful", token });

  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;