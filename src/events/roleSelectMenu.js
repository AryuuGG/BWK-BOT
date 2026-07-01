const settingsService = require("../services/settingsService");

module.exports = {
    name: "interactionCreate",
    async execute(interaction, client) {
        if (!interaction.isRoleSelectMenu()) return;

        const settings = settingsService.load();

        if (interaction.customId === "setup_admin_role") {
            settings.adminRoleId = interaction.roles.first()?.id || null;
            settingsService.save(settings);
            return interaction.update({ content: "✅ Role admin berhasil disimpan.", components: [], ephemeral: true });
        }
    }
};