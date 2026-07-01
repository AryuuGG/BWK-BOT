const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
    customId: "announcement_open",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor("#7EF29A")
            .setTitle("📢 Announcement")
            .setDescription("Pilih mode announcement yang ingin digunakan.");

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("announcement_create")
                .setLabel("Create")
                .setEmoji("📝")
                .setStyle(ButtonStyle.Success),
            new ButtonBuilder()
                .setCustomId("announcement_templates")
                .setLabel("Templates")
                .setEmoji("📂")
                .setStyle(ButtonStyle.Secondary)
        );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};