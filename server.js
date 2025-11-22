const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Hello! Your Node.js API is running successfully 🎉");
});

// Another API route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Test API Working!",
        timestamp: new Date()
    });
});

// Port for deployment
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
