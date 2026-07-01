module.exports = {
    name: "interactionCreate",
    async execute(interaction, client) {
        if (interaction.isChatInputCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command) return;
            return command.execute(interaction, client);
        }

        if (interaction.isButton()) {
            const button = client.buttons.get(interaction.customId);
            if (!button) return;
            return button.execute(interaction, client);
        }

        if (interaction.isModalSubmit()) {
            const modal = client.modals.get(interaction.customId);
            if (!modal) return;
            return modal.execute(interaction, client);
        }

        if (interaction.isStringSelectMenu()) {
            const menu = client.selectMenus.get(interaction.customId);
            if (!menu) return;
            return menu.execute(interaction, client);
        }

        if (interaction.isChannelSelectMenu()) {
            const channelEvent = client.events?.get?.("channelSelectMenu");
            if (channelEvent) return channelEvent.execute(interaction, client);
        }

        if (interaction.isRoleSelectMenu()) {
            const roleEvent = client.events?.get?.("roleSelectMenu");
            if (roleEvent) return roleEvent.execute(interaction, client);
        }
    }
};