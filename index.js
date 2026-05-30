const express = require("express");
const app = express();

app.use(express.json());

// تست سرور
app.get("/", (req, res) => {
    res.send("SMS Server is Running 🚀");
});

// دیتابیس موقت پیام‌ها
let messages = [];

// ارسال پیام
app.post("/send", (req, res) => {

    const { text, from } = req.body;

    const msg = {
        text,
        from,
        time: new Date()
    };

    messages.push(msg);

    res.json({ status: "ok", msg });
});

// گرفتن پیام‌ها
app.get("/messages", (req, res) => {
    res.json(messages);
});

// اجرای سرور
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
