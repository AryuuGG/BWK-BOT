const { EmbedBuilder, ActionRowBuilder, ChannelSelectMenuBuilder, RoleSelectMenuBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { PRIMARY } = require("../utils/colors");
const settingsService = require("../services/settingsService");

module.exports = {
    customId: "setup_menu",
    async execute(interaction) {
        const [value] = interaction.values;
        const settings = settingsService.load();

        if (value === "announcement") {
            const menu = new ChannelSelectMenuBuilder()
                .setCustomId("setup_announcement_channel")
                .setChannelTypes([0])
                .setPlaceholder("Pilih channel announcement");

            const row = new ActionRowBuilder().addComponents(menu);
            return interaction.update({ content: "Pilih channel announcement", components: [row], ephemeral: true });
        }

        if (value === "ticket") {
            const menu = new ChannelSelectMenuBuilder()
                .setCustomId("setup_ticket_category")
                .setChannelTypes([4])
                .setPlaceholder("Pilih kategori ticket");

            const row = new ActionRowBuilder().addComponents(menu);
            return interaction.update({ content: "Pilih kategori ticket", components: [row], ephemeral: true });
        }

        if (value === "logs") {
            const menu = new ChannelSelectMenuBuilder()
                .setCustomId("setup_log_channel")
                .setChannelTypes([0])
                .setPlaceholder("Pilih channel log");

            const row = new ActionRowBuilder().addComponents(menu);
            return interaction.update({ content: "Pilih channel log", components: [row], ephemeral: true });
        }

        if (value === "admin") {
            const menu = new RoleSelectMenuBuilder()
                .setCustomId("setup_admin_role")
                .setPlaceholder("Pilih role admin");

            const row = new ActionRowBuilder().addComponents(menu);
            return interaction.update({ content: "Pilih role admin", components: [row], ephemeral: true });
        }

        await interaction.update({ content: "Pengaturan selesai.", ephemeral: true });
    }
};