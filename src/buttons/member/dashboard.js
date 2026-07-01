const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

const TARGET_CHANNEL_ID = "1474338578312990852";

module.exports = {
    customId: "member_dashboard",
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🌿 BWK COMMUNITY")
            .setDescription("Halo member! Klik tombol di bawah untuk melihat announcement terbaru.");

        await interaction.reply({ embeds: [embed], ephemeral: true });

        const channel = interaction.guild?.channels?.cache?.get(TARGET_CHANNEL_ID) || await interaction.guild?.channels?.fetch(TARGET_CHANNEL_ID).catch(() => null);
        if (channel) {
            const channelLink = `https://discord.com/channels/${interaction.guild.id}/${TARGET_CHANNEL_ID}`;
            await interaction.followUp({ content: `Buka channel announcement: ${channelLink}`, ephemeral: true });
        }
    }
};