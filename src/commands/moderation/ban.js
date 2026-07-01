const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const moderationManager = require("../../managers/moderation/moderationManager");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ban")
        .setDescription("Ban member dari server")
        .addUserOption((option) =>
            option.setName("user").setDescription("User yang ingin diban").setRequired(true)
        )
        .addStringOption((option) =>
            option.setName("reason").setDescription("Alasan ban").setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const target = interaction.options.getMember("user");
        const reason = interaction.options.getString("reason") || "No reason provided";
        await moderationManager.ban(interaction, target, reason);
    }
};