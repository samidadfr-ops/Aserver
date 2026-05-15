const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

let messages = [];

// تست
app.get("/", (req, res) => {
    res.send("Server is LIVE 🚀");
});

// دریافت از اپ
app.post("/sms", (req, res) => {
    const data = req.body;
    console.log("SMS received:", data);

    messages.push(data);

    res.json({
        status: "ok"
    });
});

// نمایش در مرورگر
app.get("/sms", (req, res) => {
    res.json(messages);
});

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
