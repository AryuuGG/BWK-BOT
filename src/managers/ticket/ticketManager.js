const { ChannelType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../../utils/colors");

class TicketManager {
    async createTicket(interaction) {
        const guild = interaction.guild;
        const member = interaction.member;
        const channelName = `ticket-${member.user.username.toLowerCase()}`;

        const existingChannel = guild.channels.cache.find((channel) => channel.name === channelName);
        if (existingChannel) {
            return existingChannel;
        }

        const channel = await guild.channels.create({
            name: channelName,
            type: ChannelType.GuildText,
            topic: `Ticket created by ${member.user.tag}`,
            permissionOverwrites: [
                {
                    id: guild.roles.everyone.id,
                    deny: ["ViewChannel"]
                },
                {
                    id: member.id,
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"]
                }
            ]
        });

        const embed = new EmbedBuilder()
            .setColor(PRIMARY)
            .setTitle("🎫 Ticket Created")
            .setDescription(`Halo ${member}, ticket Anda telah dibuat.`)
            .addFields(
                { name: "Status", value: "Open", inline: true },
                { name: "Creator", value: member.user.tag, inline: true }
            );

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("ticket_close")
                .setLabel("Close")
                .setStyle(ButtonStyle.Danger),
            new ButtonBuilder()
                .setCustomId("ticket_transcript")
                .setLabel("Transcript")
                .setStyle(ButtonStyle.Secondary),
            new ButtonBuilder()
                .setCustomId("ticket_delete")
                .setLabel("Delete")
                .setStyle(ButtonStyle.Danger)
        );

        await channel.send({ embeds: [embed], components: [row] });

        return channel;
    }
}

module.exports = new TicketManager();