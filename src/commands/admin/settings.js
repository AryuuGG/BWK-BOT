const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const settingsService = require("../../services/settingsService");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("settings")
        .setDescription("Lihat konfigurasi bot saat ini")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const settings = settingsService.load();

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("⚙️ Current Settings")
            .addFields(
                { name: "Announcement Channel", value: settings.announcementChannelId || "Belum diatur", inline: true },
                { name: "Ticket Category", value: settings.ticketCategoryId || "Belum diatur", inline: true },
                { name: "Log Channel", value: settings.logChannelId || "Belum diatur", inline: true },
                { name: "Admin Role", value: settings.adminRoleId || "Belum diatur", inline: true }
            );

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};