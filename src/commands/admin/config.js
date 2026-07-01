const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("config")
        .setDescription("Buka panel konfigurasi bot")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("⚙️ Bot Configuration")
            .setDescription("Pilih opsi konfigurasi berikut.");

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("settings_view")
                .setLabel("View Settings")
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};