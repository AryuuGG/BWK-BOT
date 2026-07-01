const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { PRIMARY } = require('../../utils/colors');
const { pendingAnnouncements } = require('../../utils/announcementState');

module.exports = {
  customId: 'announcement_form',
  async execute(interaction) {
    const title = interaction.fields.getTextInputValue('announcement_title');
    const description = interaction.fields.getTextInputValue('announcement_description');
    const image = interaction.fields.getTextInputValue('announcement_image');
    const state = pendingAnnouncements.get(interaction.user.id) || {};

    const embed = new EmbedBuilder()
      .setColor(PRIMARY)
      .setTitle(title)
      .setDescription(description);

    if (image) embed.setImage(image);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('announcement_send_final').setLabel('Kirim').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId('announcement_cancel').setLabel('Batal').setStyle(ButtonStyle.Danger)
    );

    await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
  }
};