const express = require("express");

const { connectDB } = require("./db")

const app = express();

app.use(express.json());

connectDB();

const songRoutes = require("./routes/songs");

app.use("/", songRoutes);

app.listen(3000, () => console.log("server running on port 3000"));