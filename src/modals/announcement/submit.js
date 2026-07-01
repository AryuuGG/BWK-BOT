const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

const TARGET_CHANNEL_ID = "1474338578312990852";

module.exports = {
    customId: "announcement_create_modal",
    async execute(interaction) {
        const title = interaction.fields.getTextInputValue("announcement_title");
        const description = interaction.fields.getTextInputValue("announcement_description");
        const image = interaction.fields.getTextInputValue("announcement_image");
        const footer = interaction.fields.getTextInputValue("announcement_footer");

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(title)
            .setDescription(description)
            .setFooter({ text: footer || "BWK COMMUNITY" });

        if (image) {
            embed.setImage(image);
        }

        const targetChannel = interaction.guild?.channels?.cache?.get(TARGET_CHANNEL_ID) || await interaction.guild?.channels?.fetch(TARGET_CHANNEL_ID).catch(() => null);
        if (targetChannel?.send) {
            await targetChannel.send({ content: "📢 Announcement baru tersedia!", embeds: [embed] });
        }

        await interaction.reply({
            content: "✅ Announcement berhasil dikirim ke channel target.",
            ephemeral: true
        });
    }
};