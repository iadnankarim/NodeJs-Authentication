

import express from "express";
import mongoose from "mongoose";
import path from "path";
import multer from "multer";
import { User } from "./Models/User.js";
import { v2 as cloudinary } from "cloudinary";

const app = express();

// Cloudinary Config
cloudinary.config({
  cloud_name: "djedan94x",
  api_key: "888297255138387",
  api_secret: "p8z34EqFFhoteSiUe9zPpqfcfWw",
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // JSON support bhi add kiya

// Multer Config
const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage: storage });

// Routes

// Register Page
app.get("/register", (req, res) => {
  res.render("register.ejs");
});

// Create User
app.post("/register", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.send("File not uploaded");
    }

    const file = req.file.path;
    const { name, email, password } = req.body;

    // Upload image to cloudinary
    const cloudinaryRes = await cloudinary.uploader.upload(file, {
      folder: "NodeJs_Authentication_App",
    });

    // Save User
    let user = await User.create({
      profileImg: cloudinaryRes.secure_url,
      name,
      email,
      password,
    });

    console.log("User created:", user);
    res.redirect("/");
  } catch (error) {
    console.error("Error in /register:", error);
    res.send("Error Occurred");
  }
});

// Login User
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) return res.render("login.ejs", { msg: "User not found" });

    if (user.password !== password) {
      return res.render("login.ejs", { msg: "Invalid password" });
    }

    res.render("profile.ejs", { user });
  } catch (error) {
    console.error("Error in /login:", error);
    res.send("Error Occurred");
  }
});

// Get All Users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();   // DB se users fetch karo
    res.render("users.ejs", { users }); 
  } catch (error) {
    console.error("Error in /users:", error);
    res.send("Error Occurred");
  }
});


// Login Page
app.get("/", (req, res) => {
  res.render("login.ejs");
});

// MongoDB Connect
mongoose
  .connect("mongodb+srv://sumanmalakar2022:G1s1IDtzrysnBeV4@cluster0.dplswg5.mongodb.net/", {
    dbName: "NodeJS_Express_API_Series",
  })
  .then(() => console.log("Mongodb Connected"))
  .catch((error) => console.log(error));

// Start Server
const port = 1000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
