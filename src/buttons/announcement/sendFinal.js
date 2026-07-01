const { pendingAnnouncements } = require('../../utils/announcementState');

module.exports = {
  customId: 'announcement_send_final',
  async execute(interaction) {
    const state = pendingAnnouncements.get(interaction.user.id);
    if (!state?.guildId || !state?.channelId) {
      return interaction.reply({ content: 'Data announcement belum lengkap.', ephemeral: true });
    }

    const targetGuild = interaction.client.guilds.cache.get(state.guildId);
    if (!targetGuild) {
      return interaction.reply({ content: 'Server tujuan tidak ditemukan.', ephemeral: true });
    }

    const targetChannel = targetGuild.channels.cache.get(state.channelId) || await targetGuild.channels.fetch(state.channelId).catch(() => null);
    if (!targetChannel?.send) {
      return interaction.reply({ content: 'Channel tujuan tidak ditemukan atau tidak bisa dipakai.', ephemeral: true });
    }

    const payload = interaction.message.embeds[0];
    await targetChannel.send({ embeds: [payload] });
    await interaction.reply({ content: '✅ Announcement berhasil dikirim.', ephemeral: true });
  }
};