const { EmbedBuilder } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

class ModerationManager {
    async ban(interaction, target, reason = "No reason provided") {
        if (!interaction.member.permissions.has("BanMembers")) {
            return interaction.reply({ content: "❌ Anda tidak punya izin untuk ban member.", ephemeral: true });
        }

        if (!target) {
            return interaction.reply({ content: "❌ Silakan sebutkan member yang ingin diban.", ephemeral: true });
        }

        if (target.id === interaction.user.id) {
            return interaction.reply({ content: "❌ Anda tidak bisa memban diri sendiri.", ephemeral: true });
        }

        await target.ban({ reason });

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🛡️ Member Banned")
            .setDescription(`**${target.user.tag}** telah diban.`)
            .addFields({ name: "Reason", value: reason });

        await interaction.reply({ embeds: [embed] });
    }

    async kick(interaction, target, reason = "No reason provided") {
        if (!interaction.member.permissions.has("KickMembers")) {
            return interaction.reply({ content: "❌ Anda tidak punya izin untuk kick member.", ephemeral: true });
        }

        if (!target) {
            return interaction.reply({ content: "❌ Silakan sebutkan member yang ingin dikick.", ephemeral: true });
        }

        if (target.id === interaction.user.id) {
            return interaction.reply({ content: "❌ Anda tidak bisa mengkick diri sendiri.", ephemeral: true });
        }

        await target.kick(reason);

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🛡️ Member Kicked")
            .setDescription(`**${target.user.tag}** telah dikick.`)
            .addFields({ name: "Reason", value: reason });

        await interaction.reply({ embeds: [embed] });
    }

    async clear(interaction, amount = 10) {
        if (!interaction.member.permissions.has("ManageMessages")) {
            return interaction.reply({ content: "❌ Anda tidak punya izin untuk menghapus pesan.", ephemeral: true });
        }

        const messages = await interaction.channel.messages.fetch({ limit: amount });
        await interaction.channel.bulkDelete(messages, true);

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🧹 Messages Cleared")
            .setDescription(`${amount} pesan berhasil dihapus.`);

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
}

module.exports = new ModerationManager();