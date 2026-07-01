const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    customId: "ticket_transcript",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📝 Transcript")
            .setDescription("Transcript ticket akan segera tersedia.");

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};