const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/sendMessage', async (req, res) => {
    try {
        const{fullname, email, position, description} = req.body;
        console.log("User received data...!:", req.body);
        const message=`
        <b>========== USER INFORMATION FORM =========</b>
            1. Full Name   :<b><i>${fullname}</i></b>
            2. Email       :<s> ${email}</s>
            3. Position    :<u> ${position}</u>
            4. Description :<code> ${description}</code>
            5. Open Link     : <a href="https://pixabay.com/">LinkedIn Profile</a>
        `;
        const resonse = await axios.post(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML',
        });
        console.log(resonse.data);
        console.log('User send to Telegram successfully!');
        res.status(200).send('Message sent successfully!');
    }catch (error) {
        const telegramError = error.response?.data;
        console.error('Error sending message:', telegramError || error.message);
        res.status(500).json({
            message: 'Failed to send message',
            error: telegramError?.description || error.message
        });
    }

});
module.exports = router;