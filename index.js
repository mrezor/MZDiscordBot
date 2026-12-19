const { Client, GatewayIntentBits, Partials } = require('discord.js');
const bot = new Client({
    intents: Object.keys(GatewayIntentBits).map((a) => {
        return GatewayIntentBits[a]
    }),
    partials: Object.keys(Partials).map((a) => {
        return Partials[a]
    })
});
const path = require('path');
const LangManager = require('./src/structures/lang/langManager');


bot.config = require('./config');

bot.lang = new LangManager({
    defaultLang: 'fr',
    dbPath: path.join(__dirname, 'data', 'languages.json'),
});

require('./src/structures/antiCrash/antiCrash')(bot);
require('./src/structures/handlers/command')(bot);
require('./src/structures/handlers/event')(bot);


bot.login(bot.config.bot.token);