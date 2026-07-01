const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("serverinfo")
        .setDescription("Lihat informasi server"),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📊 Server Information")
            .addFields(
                { name: "Server", value: interaction.guild.name, inline: true },
                { name: "Members", value: `${interaction.guild.memberCount}`, inline: true },
                { name: "Owner", value: `<@${interaction.guild.ownerId}>`, inline: true }
            );

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};