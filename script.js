// A key to store and retrieve messages from localStorage
const STORAGE_KEY = 'simpleChatMessages';

// DOM Elements
const chatbox = document.getElementById('chatbox');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

// Initial message data structure
let messages = [];

// --- Core Utility Functions (Same as before) ---

/**
 * Loads messages from localStorage and displays them.
 */
function loadMessages() {
    const storedMessages = localStorage.getItem(STORAGE_KEY);
    if (storedMessages) {
        messages = JSON.parse(storedMessages);
        messages.forEach(msg => {
            appendMessageToChatbox(msg.text, msg.type, false); 
        });
        scrollToBottom();
    } else {
        const welcomeMessage = { 
            text: "Hello! I'm a simple rule-based chatbot. Try asking me about the weather or my name!", 
            type: 'received' 
        };
        messages.push(welcomeMessage);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        appendMessageToChatbox(welcomeMessage.text, welcomeMessage.type, false);
    }
}

/**
 * Appends a message element to the chatbox.
 */
function appendMessageToChatbox(text, type, useAnimation = true) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('message-wrapper', type);

    if (!useAnimation) {
        wrapper.style.opacity = '1';
        wrapper.style.transform = 'translateY(0)';
    }

    const message = document.createElement('div');
    message.classList.add('message');
    message.textContent = text;

    wrapper.appendChild(message);
    chatbox.appendChild(wrapper);
}

/**
 * Scrolls the chatbox to the very bottom smoothly.
 */
function scrollToBottom() {
    chatbox.scrollTop = chatbox.scrollHeight;
}

// --- Chatbot Logic ---

/**
 * Processes the user's message and returns a bot response.
 * This is the core of the simulated, rule-based chatbot.
 * @param {string} userInput - The user's message.
 * @returns {string} - The bot's response text.
 */
function generateBotResponse(userInput) {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        return "Hello there! How can I assist you today?";
    } else if (lowerInput.includes('how are you')) {
        return "I'm a computer program, so I'm always running optimally! Thanks for asking.";
    } else if (lowerInput.includes('name')) {
        return "I don't have a name, but you can call me ChatBot 🤖.";
    } else if (lowerInput.includes('weather')) {
        return "I can't check the real-time weather, but I can tell you it's always sunny in the digital world!";
    } else if (lowerInput.includes('time') || lowerInput.includes('date')) {
        const now = new Date();
        return `The current time is ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.`;
    } else if (lowerInput.includes('bye') || lowerInput.includes('goodbye')) {
        return "Goodbye! Come back anytime.";
    } else {
        return "That's interesting! I'm still learning, so I only know simple phrases. Try something else.";
    }
}

/**
 * Handles the logic for sending a new message and triggering the bot.
 */
function sendMessage() {
    const userText = messageInput.value.trim();

    if (userText === '') {
        return; // Don't send empty messages
    }

    // --- 1. User Message (Sent) ---
    const userMessage = { 
        text: userText, 
        type: 'sent' 
    };
    messages.push(userMessage);
    appendMessageToChatbox(userMessage.text, userMessage.type, true);
    scrollToBottom();
    messageInput.value = ''; // Clear the input

    // --- 2. Bot Response (Received) ---
    
    // Generate the response text
    const botResponseText = generateBotResponse(userText);

    // Simulate "typing" with a short delay (for a real-time feel)
    setTimeout(() => {
        const botMessage = { 
            text: botResponseText, 
            type: 'received' 
        };
        
        // Add bot message to array and persist
        messages.push(botMessage);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        
        // Display bot message
        appendMessageToChatbox(botMessage.text, botMessage.type, true);
        scrollToBottom();

    }, 700); // 700ms delay for a "real-time" feel
}


// --- Event Listeners ---

// 1. Send button click
sendButton.addEventListener('click', sendMessage);

// 2. Enter key press in the input field
messageInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// 3. Initialize the chat on page load
document.addEventListener('DOMContentLoaded', loadMessages);