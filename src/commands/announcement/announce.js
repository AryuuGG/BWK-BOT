const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, PermissionFlagsBits } = require('discord.js');
const { PRIMARY } = require('../../utils/colors');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Buat announcement baru untuk server tujuan')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
      await interaction.reply({ content: '❌ Hanya admin yang bisa menggunakan perintah ini.', ephemeral: true });
      return;
    }

    const embed = new EmbedBuilder()
      .setColor(PRIMARY)
      .setTitle('📢 Announcement')
      .setDescription('Pilih mode announcement yang ingin Anda gunakan.');

    const menu = new StringSelectMenuBuilder()
      .setCustomId('announcement_mode')
      .setPlaceholder('Pilih mode announcement')
      .addOptions(
        new StringSelectMenuOptionBuilder().setLabel('Buat dari awal').setValue('create').setEmoji('✍️'),
        new StringSelectMenuOptionBuilder().setLabel('Pakai template').setValue('template').setEmoji('🧩')
      );

    const row = new ActionRowBuilder().addComponents(menu);
    await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
  }
};