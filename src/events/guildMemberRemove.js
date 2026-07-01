const logManager = require("../managers/logs/logManager");

module.exports = {
    name: "guildMemberRemove",
    async execute(member, client) {
        await logManager.sendLog("Member Left", `**${member.user.tag}** keluar dari server.`, client);
    }
};