const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, ChannelSelectMenuBuilder } = require('discord.js');
const { PRIMARY } = require('../utils/colors');
const { pendingAnnouncements } = require('../utils/announcementState');

module.exports = {
  customId: 'announcement_mode',
  async execute(interaction) {
    const mode = interaction.values[0];
    const guilds = interaction.client.guilds.cache;

    if (!guilds.size) {
      return interaction.update({ content: 'Tidak ada server yang tersedia.', ephemeral: true });
    }

    const options = guilds.map((guild) =>
      new StringSelectMenuOptionBuilder().setLabel(guild.name).setValue(guild.id)
    );

    const menu = new StringSelectMenuBuilder()
      .setCustomId('announcement_target_server')
      .setPlaceholder('Pilih server tujuan')
      .addOptions(options);

    const row = new ActionRowBuilder().addComponents(menu);

    pendingAnnouncements.set(interaction.user.id, { mode });

    const embed = new EmbedBuilder()
      .setColor(PRIMARY)
      .setTitle('🎯 Pilih Server Tujuan')
      .setDescription('Pilih server tempat announcement ini akan dikirim.');

    await interaction.update({ embeds: [embed], components: [row], ephemeral: true });
  }
};