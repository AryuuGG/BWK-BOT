const fs = require("fs");
const path = require("path");

module.exports = (client) => {
    const buttonFolders = fs.readdirSync(path.join(__dirname, "../buttons"));

    for (const folder of buttonFolders) {
        const buttonFiles = fs
            .readdirSync(path.join(__dirname, "../buttons", folder))
            .filter((file) => file.endsWith(".js"));

        for (const file of buttonFiles) {
            const button = require(path.join(__dirname, "../buttons", folder, file));
            client.buttons.set(button.customId, button);
        }
    }
};