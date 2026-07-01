const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    customId: "announcement_cancel",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("❌ Announcement Cancelled")
            .setDescription("Pembuatan announcement dibatalkan.");

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};