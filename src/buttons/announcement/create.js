const { ModalBuilder, TextInputBuilder, ActionRowBuilder, TextInputStyle, PermissionFlagsBits } = require("discord.js");

const TARGET_CHANNEL_ID = "1474338578312990852";

module.exports = {
    customId: "announcement_create",
    async execute(interaction) {
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            await interaction.reply({ content: "❌ Hanya admin yang bisa membuat announcement.", ephemeral: true });
            return;
        }

        const modal = new ModalBuilder()
            .setCustomId("announcement_create_modal")
            .setTitle("Create Announcement");

        const titleInput = new TextInputBuilder()
            .setCustomId("announcement_title")
            .setLabel("Title")
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const descriptionInput = new TextInputBuilder()
            .setCustomId("announcement_description")
            .setLabel("Description")
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        const imageInput = new TextInputBuilder()
            .setCustomId("announcement_image")
            .setLabel("Image URL (optional)")
            .setStyle(TextInputStyle.Short)
            .setRequired(false);

        const footerInput = new TextInputBuilder()
            .setCustomId("announcement_footer")
            .setLabel("Footer (optional)")
            .setStyle(TextInputStyle.Short)
            .setRequired(false);

        modal.addComponents(
            new ActionRowBuilder().addComponents(titleInput),
            new ActionRowBuilder().addComponents(descriptionInput),
            new ActionRowBuilder().addComponents(imageInput),
            new ActionRowBuilder().addComponents(footerInput)
        );

        await interaction.showModal(modal);
    }
};