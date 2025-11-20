const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const mongoose = require("mongoose");

dotenv.config();
connectDB();

const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Auth routes
app.use("/api/auth", authRoutes);

// Protected routes
app.use("/api", protectedRoutes);

mongoose.connection.on("connected", () => {
    console.log("DB CONNECTED SUCCESSFULLY");
});

mongoose.connection.on("error", (err) => {
    console.log("DB ERROR:", err);
});


app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);
