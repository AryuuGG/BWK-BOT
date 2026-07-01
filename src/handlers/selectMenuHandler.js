const fs = require("fs");
const path = require("path");

module.exports = (client) => {
    const menuFiles = fs
        .readdirSync(path.join(__dirname, "../selectMenus"))
        .filter((file) => file.endsWith(".js"));

    for (const file of menuFiles) {
        const menu = require(path.join(__dirname, "../selectMenus", file));
        client.selectMenus.set(menu.customId, menu);
    }
};