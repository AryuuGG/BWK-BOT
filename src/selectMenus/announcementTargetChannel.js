const { EmbedBuilder, ModalBuilder, TextInputBuilder, ActionRowBuilder, TextInputStyle } = require('discord.js');
const { PRIMARY } = require('../utils/colors');
const { pendingAnnouncements } = require('../utils/announcementState');

module.exports = {
  customId: 'announcement_target_channel',
  async execute(interaction) {
    const channelId = interaction.channels.first()?.id;
    const state = pendingAnnouncements.get(interaction.user.id) || {};
    state.channelId = channelId;
    pendingAnnouncements.set(interaction.user.id, state);

    const embed = new EmbedBuilder()
      .setColor(PRIMARY)
      .setTitle('📝 Isi Announcement')
      .setDescription('Silakan isi detail announcement Anda.');

    const modal = new ModalBuilder()
      .setCustomId('announcement_form')
      .setTitle('Create Announcement');

    const titleInput = new TextInputBuilder()
      .setCustomId('announcement_title')
      .setLabel('Title')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const descriptionInput = new TextInputBuilder()
      .setCustomId('announcement_description')
      .setLabel('Description')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);

    const imageInput = new TextInputBuilder()
      .setCustomId('announcement_image')
      .setLabel('Image URL (opsional)')
      .setStyle(TextInputStyle.Short)
      .setRequired(false);

    modal.addComponents(
      new ActionRowBuilder().addComponents(titleInput),
      new ActionRowBuilder().addComponents(descriptionInput),
      new ActionRowBuilder().addComponents(imageInput)
    );

    await interaction.update({ embeds: [embed], components: [], ephemeral: true });
    await interaction.followUp({ content: 'Isi form berikut untuk melanjutkan.', ephemeral: true });
    await interaction.user.send({ content: 'Silakan kirim form announcement melalui modal ini.' });
    await interaction.showModal(modal);
  }
};