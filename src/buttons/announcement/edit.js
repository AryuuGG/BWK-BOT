const { ModalBuilder, TextInputBuilder, ActionRowBuilder, TextInputStyle } = require("discord.js");
const { setDraft, getDraft } = require("../../utils/announcementState");

module.exports = {
    customId: "announcement_edit",
    async execute(interaction) {
        const existing = getDraft(interaction.user.id);
        const currentTitle = existing.title || interaction.message.embeds[0]?.title || "";
        const currentDescription = existing.description || interaction.message.embeds[0]?.description || "";

        setDraft(interaction.user.id, {
            title: currentTitle,
            description: currentDescription
        });

        const modal = new ModalBuilder()
            .setCustomId("announcement_edit_modal")
            .setTitle("Edit Announcement");

        const titleInput = new TextInputBuilder()
            .setCustomId("announcement_title")
            .setLabel("Title")
            .setStyle(TextInputStyle.Short)
            .setRequired(true)
            .setValue(currentTitle);

        const descriptionInput = new TextInputBuilder()
            .setCustomId("announcement_description")
            .setLabel("Description")
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true)
            .setValue(currentDescription);

        modal.addComponents(
            new ActionRowBuilder().addComponents(titleInput),
            new ActionRowBuilder().addComponents(descriptionInput)
        );

        await interaction.showModal(modal);
    }
};