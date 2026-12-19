const { Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const COMMANDS_DIR = path.join(__dirname, '..', '..', 'commands');

module.exports = async (bot) => {
    bot.commands = new Collection();

    const register = (filePath, label) => {
        const file = path.basename(filePath, '.js');
        try {
            const command = require(filePath);
            const data = new command();

            if (bot.commands.has(data.name)) {
                console.warn('\x1b[33m' + `⚠️ La commande ${data.name} existe déjà, ${label} est ignorée.`);
                return;
            }

            bot.commands.set(data.name, data);
            console.log('\x1b[31m' + `La commande ` + '\x1b[35m' + file + '\x1b[31m' + ` est chargée ${label}`);
        } catch (error) {
            console.error(`❌ Impossible de charger la commande ${file} :`, error);
        }
    };

    const entries = fs.readdirSync(COMMANDS_DIR, { withFileTypes: true });

    for (const entry of entries) {
        if (entry.isFile() && entry.name.endsWith('.js')) {
            register(path.join(COMMANDS_DIR, entry.name), 'avec succès !');
        }
    }

    for (const folder of entries.filter((e) => e.isDirectory())) {
        const folderPath = path.join(COMMANDS_DIR, folder.name);
        for (const file of fs.readdirSync(folderPath).filter((f) => f.endsWith('.js'))) {
            register(path.join(folderPath, file), `depuis \x1b[35m${folder.name}`);
        }
    }
}