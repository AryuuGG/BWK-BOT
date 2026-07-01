const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    PermissionFlagsBits
} = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("dashboard")
        .setDescription("Open BWK Community Dashboard")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction) {
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            const embed = new EmbedBuilder()
                .setColor(PRIMARY)
                .setTitle("🌿 BWK COMMUNITY")
                .setDescription("Dashboard publik tersedia untuk member biasa.");

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId("member_dashboard")
                    .setLabel("Lihat Dashboard Member")
                    .setStyle(ButtonStyle.Primary)
            );

            return interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🌿 BWK COMMUNITY")
            .setDescription("Dashboard admin untuk mengelola announcement.")
            .setFooter({ text: "BWK COMMUNITY • Admin Dashboard" });

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("announcement_open")
                .setLabel("Open Announcement")
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};