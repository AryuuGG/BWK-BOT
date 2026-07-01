const logManager = require("../managers/logs/logManager");

module.exports = {
    name: "messageDelete",
    async execute(message, client) {
        if (message.author?.bot) return;
        await logManager.sendLog("Message Deleted", `Pesan dihapus oleh **${message.author?.tag || "unknown"}**:\n${message.content || "(tidak ada isi)"}`, client);
    }
};