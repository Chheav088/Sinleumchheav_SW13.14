require("dotenv").config();
const axios = require("axios");

const { BOT_TOKEN } = process.env;
let offset = 0;

if (!BOT_TOKEN) {
    console.error("Missing BOT_TOKEN in the .env file.");
    process.exit(1);
}

const API = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function runBotReply() {
    try {
        const response = await axios.get(`${API}/getUpdates`, {
            params: {
                offset,
                timeout: 30
            },
        });
        for (const update of response.data.result) {
            offset = update.update_id + 1;

            if (update.message?.text) {
                const chatId = update.message.chat.id;
                const text = update.message.text.toLowerCase();
                let reply="I don't understand your word!";
                if(text=="hi" || text=="hello")reply="Hello, how can I help you?";
                else if(text=="how are you?")reply="I'm fine, thanks!";
                else if(text=="what is your name?")reply="I'm a bot!";
                else if(text=="where are you study?")reply="I'm studying at Setec Institute!";
                await axios.post(`${API}/sendMessage`, {
                    chat_id: chatId,
                    text: reply
                });
            }
        }
    } catch (error) {
        const details = error.response?.data?.description || error.message;
        console.error("Telegram bot error:", details);
    }
}

async function startPolling() {
    console.log("Telegram bot polling started");

    while (true) {
        await runBotReply();
    }
}

startPolling();