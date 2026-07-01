const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("avatar")
        .setDescription("Lihat avatar pengguna.")
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("Pilih pengguna")
                .setRequired(false)
        ),

    async execute(interaction) {
        const user = interaction.options.getUser("user") || interaction.user;

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle(`${user.username}'s Avatar`)
            .setImage(user.displayAvatarURL({ dynamic: true, size: 4096 }))
            .setFooter({ text: `Requested by ${interaction.user.username}` });

        await interaction.reply({ embeds: [embed] });
    }
};