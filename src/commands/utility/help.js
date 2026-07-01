const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("help")
        .setDescription("Menampilkan daftar command untuk member."),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📚 BWK COMMUNITY • MEMBER COMMANDS")
            .setDescription(
                "Berikut adalah command yang dapat digunakan oleh seluruh member."
            )
            .addFields(
                {
                    name: "🛠️ Utility",
                    value:
                        "`/help` - Menampilkan daftar command.\n" +
                        "`/ping` - Cek latency bot.\n" +
                        "`/avatar` - Lihat avatar pengguna.\n" +
                        "`/admininfo` - Informasi Admin Server Dan Admin Map Ujiashi.\n" +
                        "`/social` - Informasi social BWK COMMUNITY.\n" +
                        "`/rules` - Informasi Rules Server.\n" +
                        "`/userinfo` - Informasi pengguna.\n" +
                        "`/roleinfo` - Informasi role.\n" +
                        "`/serverinfo` - Informasi server."
                }
            )
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({
                text: `BWK Community • ${interaction.guild.memberCount} Members`
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};