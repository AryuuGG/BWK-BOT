const settingsService = require("../services/settingsService");

module.exports = {
    name: "interactionCreate",
    async execute(interaction, client) {
        if (!interaction.isChannelSelectMenu()) return;

        const settings = settingsService.load();

        if (interaction.customId === "setup_announcement_channel") {
            settings.announcementChannelId = interaction.channels.first()?.id || null;
            settingsService.save(settings);
            return interaction.update({ content: "✅ Channel announcement berhasil disimpan.", components: [], ephemeral: true });
        }

        if (interaction.customId === "setup_ticket_category") {
            settings.ticketCategoryId = interaction.channels.first()?.id || null;
            settingsService.save(settings);
            return interaction.update({ content: "✅ Kategori ticket berhasil disimpan.", components: [], ephemeral: true });
        }

        if (interaction.customId === "setup_log_channel") {
            settings.logChannelId = interaction.channels.first()?.id || null;
            settingsService.save(settings);
            return interaction.update({ content: "✅ Channel log berhasil disimpan.", components: [], ephemeral: true });
        }
    }
};