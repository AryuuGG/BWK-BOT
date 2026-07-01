const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../utils/colors");
const { templates } = require("../utils/announcementTemplates");

module.exports = {
    customId: "announcement_template_select",
    async execute(interaction) {
        const templateKey = interaction.values[0];
        const template = templates[templateKey];

        if (!template) {
            return interaction.update({ content: "Template tidak ditemukan.", ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(template.title)
            .setDescription(template.description)
            .setFooter({ text: template.footer });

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

        await interaction.update({ embeds: [embed], components: [row], ephemeral: true });
    }
};