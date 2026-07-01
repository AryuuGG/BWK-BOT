const ticketManager = require("../../managers/ticket/ticketManager");

module.exports = {
    customId: "ticket_open",
    async execute(interaction) {
        const channel = await ticketManager.createTicket(interaction);
        await interaction.reply({ content: `🎫 Ticket Anda telah dibuat: <#${channel.id}>`, ephemeral: true });
    }
};