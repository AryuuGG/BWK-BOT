const logManager = require("../managers/logs/logManager");

module.exports = {
    name: "guildMemberAdd",
    async execute(member, client) {
        await logManager.sendLog("Member Joined", `**${member.user.tag}** bergabung ke server.`, client);
    }
};