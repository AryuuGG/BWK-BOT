const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("userinfo")
        .setDescription("Lihat informasi pengguna.")
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("Pilih pengguna")
                .setRequired(false)
        ),

    async execute(interaction) {
        const member =
            interaction.options.getMember("user") || interaction.member;

        const user = member.user;

        const roles = member.roles.cache
            .filter(role => role.id !== interaction.guild.id)
            .map(role => role.toString())
            .join(", ") || "Tidak ada";

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setAuthor({
                name: user.tag,
                iconURL: user.displayAvatarURL({ dynamic: true })
            })
            .setThumbnail(user.displayAvatarURL({ dynamic: true }))
            .addFields(
                {
                    name: "👤 Username",
                    value: `${user.username}`,
                    inline: true
                },
                {
                    name: "🆔 ID",
                    value: user.id,
                    inline: true
                },
                {
                    name: "🤖 Bot",
                    value: user.bot ? "Ya" : "Tidak",
                    inline: true
                },
                {
                    name: "📅 Akun Dibuat",
                    value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`,
                    inline: false
                },
                {
                    name: "📥 Bergabung Server",
                    value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`,
                    inline: false
                },
                {
                    name: "🎭 Roles",
                    value: roles
                }
            )
            .setFooter({
                text: `Requested by ${interaction.user.username}`
            });

        await interaction.reply({ embeds: [embed] });
    }
};