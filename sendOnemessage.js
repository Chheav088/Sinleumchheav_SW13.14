require("dotenv").config();
const path = require("path");
const axios = require("axios");
const Formdata = require("form-data");
const fs = require("fs");
const chatId = process.env.CHAT_ID;
const botToken = process.env.BOT_TOKEN;
const API = `https://api.telegram.org/bot${botToken}`;

async function sendOneMessage(imagepath) {
    try {
        if (!botToken || !chatId) {
            throw new Error("BOT_TOKEN and CHAT_ID must be set in .env");
        }
        const form= new Formdata();
        form.append("chat_id", chatId);
        form.append("photo", fs.createReadStream(imagepath));
        form.append("caption", "ក្រុមហ៊ុនធានារ៉ាប់រងអាយុជីវិត សម្រាប់ប្រជាជនកម្ពុជា");
        const response = await axios.post(`${API}/sendPhoto`, form, {
            headers: form.getHeaders()
        });
        console.log("Response:", response.data);
        console.log("Image sent successfully");
    } catch (error) {
        // const details = error.response?.data?.description || error.message;
        console.error("Error send image", error);
    }
}
const listimage=path.join(
    __dirname,
    "Photo",
    "2.jpg"
);
if (!fs.existsSync(listimage)) {
    console.error("Image file does not exist:", listimage);
}else{
    sendOneMessage(listimage);
}
