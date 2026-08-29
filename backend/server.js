const express = require("express");
const connectDB = require("./src/config/config");
require("dotenv").config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Expense Tracker API"
    });
});

const startServer = async () => {
    try {
        connectDB();
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`)
        });
    } catch (error) {
        console.error(error);
    }
}
startServer();

