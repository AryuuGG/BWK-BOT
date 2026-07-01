const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const settingsService = require("../../services/settingsService");

class LogManager {
    async sendLog(type, description, client) {
        const settings = settingsService.load();
        const channelId = settings.logChannelId;

        if (!channelId) return;

        const channel = client.channels.cache.get(channelId) || await client.channels.fetch(channelId).catch(() => null);
        if (!channel) return;

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(`📝 ${type}`)
            .setDescription(description)
            .setTimestamp();

        await channel.send({ embeds: [embed] });
    }
}

module.exports = new LogManager();