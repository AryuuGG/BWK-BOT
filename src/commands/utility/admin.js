const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

const { PRIMARY } = require("../../utils/colors");

// Role Admin Server
const SERVER_ADMIN_ROLES = [
    "1451253998731661494",
    "1451254621401252055"
];

// Role Admin Map Ujiashi
const MAP_ADMIN_ROLE = "1521062303091654697";

module.exports = {
    data: new SlashCommandBuilder()
        .setName("admininfo")
        .setDescription("Menampilkan daftar staff BWK Community."),

    async execute(interaction) {
        await interaction.guild.members.fetch();

        // Owner Server
        const owner = await interaction.guild.fetchOwner();

        // ===========================
        // ADMIN SERVER
        // ===========================
        const serverAdmins = interaction.guild.members.cache.filter(member =>
            !member.user.bot &&
            SERVER_ADMIN_ROLES.some(roleId => member.roles.cache.has(roleId))
        );

        // Pastikan Owner selalu masuk
        serverAdmins.set(owner.id, owner);

        const serverAdminList = [...serverAdmins.values()]
            .sort((a, b) => b.roles.highest.position - a.roles.highest.position)
            .map(member =>
                member.id === owner.id
                    ? `🛡️ ${member}`
                    : `🛡️ ${member}`
            )
            .join("\n") || "*Belum ada Administrator.*";

        // ===========================
        // ADMIN MAP
        // ===========================
        const mapAdmins = interaction.guild.members.cache.filter(member =>
            !member.user.bot &&
            member.roles.cache.has(MAP_ADMIN_ROLE)
        );

        const mapAdminList = [...mapAdmins.values()]
            .map(member => `🗺️ ${member}`)
            .join("\n") || "*Belum ada Admin Map.*";

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("👑 BWK Community Staff")
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .addFields(
                {
                    name: "👑 Administrator BWK Community",
                    value: serverAdminList,
                    inline: false
                },
                {
                    name: "🗺️ Admin Map Ujiashi",
                    value: mapAdminList,
                    inline: false
                },
                {
                    name: "📊 Statistik",
                    value:
                        `**Administrator:** ${serverAdmins.size}\n` +
                        `**Admin Map:** ${mapAdmins.size}`,
                    inline: false
                }
            )
            .setFooter({
                text: `BWK Community • Requested by ${interaction.user.username}`
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};