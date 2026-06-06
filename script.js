const chatBox = document.getElementById("chat-box");

function sendMessage() {

    const input = document.getElementById("message");

    const message = input.value.trim();

    if(message === "") return;

    const userDiv = document.createElement("div");

    userDiv.classList.add("user");

    userDiv.innerHTML =
        "<strong>You:</strong> " + message;

    chatBox.appendChild(userDiv);

    let reply = "";

    if(message.toLowerCase().includes("skill")) {

        reply =
        "Richa has skills in SEO, Content Writing, Google Analytics, Canva and MS Office.";

    }
    else if(message.toLowerCase().includes("education")) {

        reply =
        "Richa is pursuing BSc (Hons) IT at Techspire College.";

    }
    else if(message.toLowerCase().includes("contact")) {

        reply =
        "You can contact Richa via email or phone.";

    }
    else {

        reply =
        "I am Richa's portfolio assistant. Ask me about skills, education or experience.";

    }

    const botDiv = document.createElement("div");

    botDiv.classList.add("bot");

    botDiv.innerHTML =
        "<strong>Bot:</strong> " + reply;

    chatBox.appendChild(botDiv);

    chatBox.scrollTop =
    chatBox.scrollHeight;

    input.value = "";
}