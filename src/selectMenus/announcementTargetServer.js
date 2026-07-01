const { EmbedBuilder, ActionRowBuilder, ChannelSelectMenuBuilder } = require('discord.js');
const { PRIMARY } = require('../utils/colors');
const { pendingAnnouncements } = require('../utils/announcementState');

module.exports = {
  customId: 'announcement_target_server',
  async execute(interaction) {
    const guildId = interaction.values[0];
    const guild = interaction.client.guilds.cache.get(guildId);
    const state = pendingAnnouncements.get(interaction.user.id) || {};
    state.guildId = guildId;
    pendingAnnouncements.set(interaction.user.id, state);

    const menu = new ChannelSelectMenuBuilder()
      .setCustomId('announcement_target_channel')
      .setChannelTypes([0])
      .setPlaceholder('Pilih channel announcement');

    const row = new ActionRowBuilder().addComponents(menu);

    const embed = new EmbedBuilder()
      .setColor(PRIMARY)
      .setTitle('📣 Pilih Channel Tujuan')
      .setDescription(`Server: ${guild?.name || guildId}`);

    await interaction.update({ embeds: [embed], components: [row], ephemeral: true });
  }
};