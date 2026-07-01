const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../utils/colors");

module.exports = {
    customId: "dashboard_menu",
    async execute(interaction) {
        const [value] = interaction.values;

        if (value !== "announcement") {
            const embed = new EmbedBuilder()
                .setColor(PRIMARY)
                .setTitle("⚙️ Dashboard")
                .setDescription("Fitur lain masih belum aktif.");

            await interaction.update({ embeds: [embed], components: [], ephemeral: true });
            return;
        }

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📢 Announcement Center")
            .setDescription("Klik tombol di bawah untuk membuat announcement.");

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("announcement_open")
                .setLabel("Open Announcement")
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.update({ embeds: [embed], components: [row], ephemeral: true });
    }
};