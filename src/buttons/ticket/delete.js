const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    customId: "ticket_delete",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🗑️ Ticket Deleted")
            .setDescription("Ticket ini akan dihapus.");

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};