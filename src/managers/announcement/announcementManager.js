const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const settingsService = require("../../services/settingsService");

class AnnouncementManager {
    async sendAnnouncement(interaction, payload) {
        const settings = settingsService.load();
        const channelId = settings.announcementChannelId;

        if (!channelId) {
            return interaction.reply({ content: "❌ Channel announcement belum diatur. Jalankan /setup dulu.", ephemeral: true });
        }

        const channel = interaction.guild.channels.cache.get(channelId) || await interaction.guild.channels.fetch(channelId);

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(payload.title)
            .setDescription(payload.description)
            .setFooter({ text: payload.footer || "BWK COMMUNITY" });

        if (payload.image) {
            embed.setImage(payload.image);
        }

        await channel.send({ embeds: [embed] });
        return interaction.reply({ content: "✅ Announcement berhasil dikirim.", ephemeral: true });
    }
}

module.exports = new AnnouncementManager();