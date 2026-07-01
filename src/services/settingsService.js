const fs = require("fs");
const path = require("path");

class SettingsService {
    constructor() {
        this.filePath = path.join(__dirname, "..", "database", "settings.json");
    }

    load() {
        if (!fs.existsSync(this.filePath)) {
            return {};
        }
        return JSON.parse(fs.readFileSync(this.filePath, "utf8"));
    }

    save(data) {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }
}

module.exports = new SettingsService();