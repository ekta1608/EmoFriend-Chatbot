const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "/")));

app.post("/chat", (req, res) => {
    const msg = (req.body.message || "").toLowerCase().trim();
    let reply;

    // Greetings
    if (msg.includes("hi") || msg.includes("hii") || msg.includes("hello")) {
        reply = "Hey there! 💛 How are you feeling today?";
    } 
    // Sad or lonely
    else if (msg.includes("sad") || msg.includes("lonely")) {
        reply = "I’m here for you ❤️ It’s okay to feel low sometimes.";
    } 
    // Happy or good
    else if (msg.includes("happy") || msg.includes("good")) {
        reply = "That’s great! Keep spreading the positivity 💛";
    } 
    // Stressed or anxious
    else if (msg.includes("stress") || msg.includes("anxious")) {
        reply = "Take a deep breath… you’ve got this!";
    } 
    // Fallback random motivational response
    else {
        const responses = [
            "You're stronger than you think ❤️",
            "Believe me, you matter more than you know.",
            "Breathe… everything will be alright 💛",
            "One tough moment doesn’t define your life."
        ];
        reply = responses[Math.floor(Math.random() * responses.length)];
    }

    res.json({ reply });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
