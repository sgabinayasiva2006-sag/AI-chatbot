const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerText = message;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg;
}

async function sendMessage() {
    const message = input.value.trim();

    if (!message) return;

    // Display user message
    addMessage(message, "user");
    input.value = "";

    // Display typing indicator
    const botMessage = addMessage("Typing...", "bot");

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ message }),
        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();
        botMessage.innerText = data.reply;
    } catch (error) {
        console.error("Error:", error);
        botMessage.innerText = "❌ Unable to connect to the AI.";
    }
}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});