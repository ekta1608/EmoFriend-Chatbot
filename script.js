// -------------------------
// Chat display function
// -------------------------
function addMessage(text, sender) {
    const chatWindow = document.getElementById("chatWindow");
    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.innerText = text;
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// -------------------------
// Send message to backend
// -------------------------
async function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    addMessage("Typing...", "bot");

    try {
        const res = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text })
        });

        const data = await res.json();

        document.getElementById("chatWindow").lastChild.remove();
        addMessage(data.reply, "bot");

    } catch (err) {
        document.getElementById("chatWindow").lastChild.remove();
        addMessage("Sorry, I’m having trouble right now.", "bot");
        console.error(err);
    }
}

// -------------------------
// Motivational notifications
// -------------------------
const quotes = [
    "You're stronger than you think ❤️",
    "It's okay to feel low, I'm here with you.",
    "Believe me, you matter more than you know.",
    "Breathe… everything will be alright 💛",
    "One tough moment doesn’t define your life.",
    "You don't have to be great to start but you have to start to be great",
    "You are the sunshine of someone's world",
    "You are the strongest in your bloodline"
];

function requestNotificationPermission() {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            alert("Motivation messages activated 💛");
            startNotifications();
        }
    });
}

function startNotifications() {
    setInterval(() => {
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        new Notification("Checking on you 💛", { body: quote });
    }, 10000); // 10 minutes
}
