const {
    ActivityType,
    Events,
    PresenceUpdateStatus
} = require('discord.js');
const os = require("os");
const process = require("process");
const package = require('../../../package.json');
const eventHandler = require('../../structures/handlers/event');

module.exports = {
    name: Events.ClientReady,
    async execute(bot) {
        const usedMemory = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);
        const totalMemory = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
        const cpuModel = os.cpus()[0].model;
        const cpuCores = os.cpus().length;

        console.log('\x1b[33m' + `• User: \x1b[39m${bot.user.username}\n`
            + '\x1b[33m' + `• Commands: \x1b[39m${bot.commands.size}\n`
            + '\x1b[33m' + `• Events: \x1b[39m${eventHandler.getEventCount()}\n`
            + '\x1b[33m' + `• Guilds: \x1b[39m${bot.guilds.cache.size}\n`
            + '\x1b[33m' + `• Members: \x1b[39m${bot.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)}\n`
            + '\x1b[33m' + `• Channels: \x1b[39m${bot.channels.cache.size}\n`
            + '\x1b[33m' + `• RAM: \x1b[39m${usedMemory} MB / ${totalMemory} GB\n`
            + '\x1b[33m' + `• Processor: \x1b[39m${cpuModel} (${cpuCores} cœurs)\n`
            + '\x1b[33m' + `• Version: \x1b[39m${package.version}\n`
            + '\x1b[33m' + `• NodeJS Version: \x1b[39m${process.version.replace('v', '')}\n`
            + '\x1b[33m' + `• DiscordJS Version: \x1b[39m${package.dependencies['discord.js'].toString().replace('^', "").trim()}`);

        bot.user.setPresence({
            activities: [{
                name: `Version: ${package.version}`,
                type: ActivityType.Custom
            }]
        });

        bot.user.setStatus(PresenceUpdateStatus.DoNotDisturb);

        console.log("\x1b[34m⏳  Preloading recent messages...");
        for (const guild of bot.guilds.cache.values()) {
            try {
                const channels = await guild.channels.fetch();

                for (const channel of channels.values()) {
                    if (channel?.isTextBased?.() && channel.viewable && channel.messages) {
                        try {
                            await channel.messages.fetch({ limit: 100 });
                        } catch (err) {
                            console.warn(`⚠️ Unable to load #${channel.name} : ${err.message}`);
                        }
                    }
                }
            } catch (err) {
                console.warn(`⚠️ Error loading lounges ${guild.name} : ${err.message}`);
            }
        }
        console.log("\x1b[32m✅  Preloading complete !");
    }
}