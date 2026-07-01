const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const settingsService = require("../../services/settingsService");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("setup")
        .setDescription("Setup konfigurasi bot")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const settings = settingsService.load();
        settings.announcementChannelId = "1474338578312990852";
        settingsService.save(settings);

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🛠️ Setup Selesai")
            .setDescription("Channel announcement sudah diatur ke <#1474338578312990852>.");

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};