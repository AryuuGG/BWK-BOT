const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("rules")
        .setDescription("Menampilkan aturan BWK Community."),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("📜 BWK Community Rules")
            .setDescription("Mohon patuhi seluruh aturan berikut agar BWK Community tetap nyaman bagi semua member.")
            .addFields(
                {
                    name: "📖 Aturan Umum",
                    value:
                        "• Dilarang membuat drama dalam bentuk apa pun.\n" +
                        "• Jangan Spam Soundboard.\n" +
                        "• Wajib saling menghormati antar member..\n" +
                        "• Gunakan channel sesuai dengan fungsinya.\n" +
                        "• Dilarang mengirim konten NSFW, ilegal, atau berbahaya.\n" +
                        "• Dilarang spam atau mengganggu chat.\n" +
                        "• Have Fun."
                },
                {
                    name: "⚠️ Sanksi",
                    value:
                        "Pelanggaran dapat dikenakan **Warning**, **Mute**, **Kick**, atau **Ban** sesuai tingkat pelanggaran."
                }
            )
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({
                text: `BWK Community • ${interaction.guild.name}`
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};