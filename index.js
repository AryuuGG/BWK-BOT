require("dotenv").config();
const client = require("./src/client");
const commandHandler = require("./src/handlers/commandHandler");
const eventHandler = require("./src/handlers/eventHandler");
const buttonHandler = require("./src/handlers/buttonHandler");
const modalHandler = require("./src/handlers/modalHandler");
const selectMenuHandler = require("./src/handlers/selectMenuHandler");

commandHandler(client);
eventHandler(client);
buttonHandler(client);
modalHandler(client);
selectMenuHandler(client);

client.login(process.env.TOKEN);