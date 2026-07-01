const announcementManager = require("../../managers/announcement/announcementManager");

module.exports = {
    customId: "announcement_send",
    async execute(interaction) {
        const payload = interaction.message.embeds[0];
        const title = payload?.title || "Announcement";
        const description = payload?.description || "No description";
        const footer = payload?.footer?.text || "BWK COMMUNITY";
        const image = payload?.image?.url || null;

        await announcementManager.sendAnnouncement(interaction, { title, description, footer, image });
    }
};