const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("social")
        .setDescription("Menampilkan seluruh sosial media dan link BWK Community."),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🌐 BWK Community Social")
            .setDescription("Temukan seluruh platform resmi BWK Community di bawah ini.")
            .addFields(
                {
                    name: "🎵 TikTok",
                    value: "https://www.tiktok.com/@bwk.community?_r=1&_t=ZS-97OvpSKw0Wb"
                },
                {
                    name: "🎮 Komunitas BWK (Roblox Group)",
                    value: "https://www.roblox.com/share/g/412812396"
                },
                {
                    name: "👕 Baju BWK V1",
                    value: "https://www.roblox.com/share?code=c42870aae3b1d648a9da0657b6ed7264&type=AvatarItemDetails"
                },
                {
                    name: "🧥 Baju BWK V2",
                    value: "https://www.roblox.com/id/catalog/87237542059045/BWK-COMMUNITY-V2"
                }
            )
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({
                text: "BWK Community • Official Links"
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};