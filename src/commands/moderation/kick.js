const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const moderationManager = require("../../managers/moderation/moderationManager");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("kick")
        .setDescription("Kick member dari server")
        .addUserOption((option) =>
            option.setName("user").setDescription("User yang ingin dikick").setRequired(true)
        )
        .addStringOption((option) =>
            option.setName("reason").setDescription("Alasan kick").setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction) {
        const target = interaction.options.getMember("user");
        const reason = interaction.options.getString("reason") || "No reason provided";
        await moderationManager.kick(interaction, target, reason);
    }
};