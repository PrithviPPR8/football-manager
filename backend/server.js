require("dotenv").config();

const express = require("express");
const cors = require("cors");

const playerRoutes = require("./routes/playerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(playerRoutes);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
})