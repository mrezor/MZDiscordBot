const fs = require('fs');
const path = require('path');

const EVENTS_DIR = path.join(__dirname, '..', '..', 'events');

let eventCount = 0;

module.exports = async (bot) => {
  eventCount = 0;

  const register = (filePath, label) => {
    const file = path.basename(filePath, '.js');
    try {
      const event = require(filePath);
      bot.on(event.name, (...args) => {
        Promise.resolve(event.execute(...args, bot)).catch((error) => {
          console.error(`❌ Erreur dans l'event ${file} :`, error);
        });
      });
      eventCount++;
      console.log('\x1b[32m' + `L'event ` + '\x1b[35m' + file + '\x1b[32m' + ` est chargée avec succès ${label}`);
    } catch (error) {
      console.error(`❌ Impossible de charger l'event ${file} :`, error);
    }
  };

  const entries = fs.readdirSync(EVENTS_DIR, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.js')) {
      register(path.join(EVENTS_DIR, entry.name), '!');
    }
  }

  for (const folder of entries.filter((e) => e.isDirectory())) {
    const folderPath = path.join(EVENTS_DIR, folder.name);
    for (const file of fs.readdirSync(folderPath).filter((f) => f.endsWith('.js'))) {
      register(path.join(folderPath, file), `depuis \x1b[35m${folder.name}`);
    }
  }
}

module.exports.getEventCount = () => eventCount;