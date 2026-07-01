const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");
const { templates } = require("../../utils/announcementTemplates");

module.exports = {
    customId: "announcement_templates",
    async execute(interaction) {
        const options = Object.entries(templates).map(([key, value]) =>
            new StringSelectMenuOptionBuilder().setLabel(value.title).setValue(key)
        );

        const menu = new StringSelectMenuBuilder()
            .setCustomId("announcement_template_select")
            .setPlaceholder("Pilih template announcement")
            .addOptions(options);

        const row = new ActionRowBuilder().addComponents(menu);

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📂 Template Announcement")
            .setDescription("Pilih template yang ingin Anda gunakan.");

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};