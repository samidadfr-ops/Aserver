const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// JSON support
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Server is LIVE 🚀");
});

// Receive data
app.post("/send", (req, res) => {
    const data = req.body;
    console.log("Message received:", data);

    res.json({
        status: "ok",
        message: "Data received successfully"
    });
});

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
