const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

const studentRoutes = require("./routes/routes");

app.use("/", studentRoutes);

app.listen(8080, () => {console.log("Server running on port 8080")});