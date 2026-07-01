const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const { setDraft } = require("../../utils/announcementState");

module.exports = {
    customId: "announcement_edit_modal",
    async execute(interaction) {
        const title = interaction.fields.getTextInputValue("announcement_title");
        const description = interaction.fields.getTextInputValue("announcement_description");

        setDraft(interaction.user.id, { title, description });

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(title)
            .setDescription(description)
            .setFooter({ text: "BWK COMMUNITY" });

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("announcement_send")
                .setLabel("Kirim")
                .setStyle(ButtonStyle.Success),
            new ButtonBuilder()
                .setCustomId("announcement_edit")
                .setLabel("Edit")
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};