require("dotenv").config();
const axios = require("axios");
const path = require("path");
const FormData = require("form-data");
const fs = require("fs");

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatId = process.env.CHAT_ID;

async function sendMultipleImage(chatId, images) {
    try {
        const form = new FormData();
        form.append("chat_id", chatId);
        const media = [];

        images.forEach((image, index) => {
            const fileName = `photo${index }`;
            media.push({
                type: "photo",
                media: `attach://${fileName}`,
            });
            form.append(fileName, fs.createReadStream(image));
        });

        form.append("media", JSON.stringify(media));
        const response = await axios.post(`${API}/sendMediaGroup`, form, {
            headers: form.getHeaders()
        });
        console.log(response.data);
        console.log("Images sent successfully:");
    } catch (error) {
        console.error("Failed to send images:", error.response?.data || error.message);
    }
}

const listimage = [
    path.join(__dirname, "PHOTO", "4.jpg"),
    path.join(__dirname, "PHOTO", "2.jpg"),
    path.join(__dirname, "PHOTO", "3.jpg")
];

sendMultipleImage(chatId, listimage);
