const logManager = require("../managers/logs/logManager");

module.exports = {
    name: "messageUpdate",
    async execute(oldMessage, newMessage, client) {
        if (oldMessage.author?.bot || newMessage.author?.bot) return;
        await logManager.sendLog("Message Edited", `Pesan diedit oleh **${newMessage.author?.tag || "unknown"}**:\n**Sebelum:** ${oldMessage.content || "(tidak ada isi)"}\n**Sesudah:** ${newMessage.content || "(tidak ada isi)"}`, client);
    }
};