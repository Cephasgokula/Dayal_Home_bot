import TelegramBot from "node-telegram-bot-api";
const token = process.env.BOT_TOKEN || "8361948817:AAEIJTe2iZNNxXg7K4xueD8S8_-LPxoNZ1Q";

const bot = new TelegramBot(token,{polling : true});
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "hello I am Alive!");
});

bot.on("message",(msg) => {
    if(msg.text && msg.text !== "/start") {
        bot.sendMessage(msg.chat.id, "I am Alive!");
    }
});