module.exports = {
    name: "ready",
    once: true,
    async execute(client) {
        console.clear();
        console.log("====================================");
        console.log("🌿 BWK COMMUNITY BOT");
        console.log("====================================");
        console.log(`🤖 ${client.user.tag}`);
        console.log(`🆔 ${client.user.id}`);
        console.log(`🏠 ${client.guilds.cache.size} Server`);
        console.log("✅ Bot Online");
        console.log("====================================");
    }
};