const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    customId: "ticket_close",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🔒 Ticket Closed")
            .setDescription("Ticket ini telah ditutup.");

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};