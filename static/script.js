const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const restartBtn = document.getElementById('restart-btn');

// Append message to chat box
function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.classList.add('message', sender);
    if (sender === 'bot') {
        // Add small robot icon on the left of bot messages
        const icon = document.createElement('img');
        icon.src = '/static/robot.jpg'; // same icon as header
        icon.alt = 'Bot';
        icon.classList.add('msg-icon');
        msg.appendChild(icon);
    }
    const msgText = document.createElement('span');
    msgText.textContent = text;
    msg.appendChild(msgText);

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage(message, 'user');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;

    fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
    })
        .then((res) => res.json())
        .then((data) => {
            appendMessage(data.reply, 'bot');
        })
        .catch(() => {
            appendMessage("Sorry, something went wrong.", 'bot');
        })
        .finally(() => {
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        });
}

function restartConversation() {
    chatBox.innerHTML = '';
    userInput.value = '';
    userInput.focus();
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
});
restartBtn.addEventListener('click', restartConversation);
