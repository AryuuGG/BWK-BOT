const fs = require("fs");
const path = require("path");

module.exports = (client) => {
    const modalFolders = fs.readdirSync(path.join(__dirname, "../modals"), { withFileTypes: true }).filter((dirent) => dirent.isDirectory());

    for (const folder of modalFolders) {
        const modalFiles = fs
            .readdirSync(path.join(__dirname, "../modals", folder.name))
            .filter((file) => file.endsWith(".js"));

        for (const file of modalFiles) {
            const modal = require(path.join(__dirname, "../modals", folder.name, file));
            client.modals.set(modal.customId, modal);
        }
    }
};