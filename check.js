require("dotenv").config();
const axios=require("axios");
//check on file .env correct
if(process.env.CHAT_ID || process.env.BOT_TOKEN ){
    console.log("File env loaded chatID and bottoken successfully");
    console.log("1. CHAT_ID  : ",process.env.CHAT_ID);
    console.log("2. BOTTOKEN : ",process.env.BOT_TOKEN);

}else{
    console.log("Error loaded env file, please check again?");
}

//create function getTelegramBot() -> access username bot 
async function getTelegramBot(){
    try {
        const response = await axios.get(`
            https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe
        `);
        const pid=1,pname="Coca Cola",price=1.47,quantity=24000,amount=quantity*price,description="best drink",createdate="11-22-2026";
        const formartid=pid.toString().padStart(3,0)
        const USDollar = new Intl.NumberFormat("en-US",{
            style:"currency",currency:"USD"
        });
        const message=`
        <b>======= PRODUCT INFORMATION =======</b>
        1. PRODUCT ID   :   ${formartid}
        2. PRODUCT NAME :   <b>${pname}</b>
        3. PRICE        :   <u>${USDollar.format(price)}</u>
        4. QUANTITY     :   ${quantity} units
        5. AMOUNT       :   ${USDollar.format(amount)}
        6. DESCRIPTION  :   <a href="http://www.coca-cola.com">${description}</a>
        7. CREATE DATE  :   <code>${createdate}</code>
        <i>======= END OF PRODUCT =======</i>
        `;
        await axios.post(`
             https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage
            `,
            {
                chat_id: process.env.CHAT_ID,
                text:message,
                parse_mode:"HTML"
            }
        ).then(()=>{
            console.log("Telegram bot send text successful")
        })
        if(response.data.ok){
            console.log("NodeJS connect to telegramBot successfully");
            console.log("username :",response.data.result.username);
        }
    }catch(error){
        console.error("Error connect to TelegramBOT",error)
    }
}
//call function getTelegramBot
getTelegramBot();