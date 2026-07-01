const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket")
        .setDescription("Command telah dinonaktifkan."),
    async execute(interaction) {
        return interaction.reply({
            content: "❌ Command telah dinonaktifkan **Pake Koya Aja Biar Ga ribet cape tau buat nya hehe -Aryuu**",
            ephemeral: true
        });
    }
};