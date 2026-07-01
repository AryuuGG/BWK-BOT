const fs = require("fs");
const path = require("path");

module.exports = async function commandHandler(client) {
    const commandsPath = path.join(__dirname, "..", "commands");
    const commandFolders = fs.readdirSync(commandsPath, { withFileTypes: true }).filter(dirent => dirent.isDirectory());

    for (const folder of commandFolders) {
        const folderPath = path.join(commandsPath, folder.name);
        const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith(".js"));

        for (const file of commandFiles) {
            const filePath = path.join(folderPath, file);
            const command = require(filePath);

            if (command.data && command.execute) {
                client.commands.set(command.data.name, command);
            }
        }
    }
};