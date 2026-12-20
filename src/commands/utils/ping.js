const {
    EmbedBuilder,
    MessageFlags
} = require('discord.js');
const en = require('../../structures/lang/locales/en.json');
const fr = require('../../structures/lang/locales/fr.json');

class command {
    constructor() {
        this.name = "ping",
        this.description = en.command.ping.description,
        this.descriptionLocalizations = {
            fr: fr.command.ping.description
        },
        this.category = "⚙️ Utils",
        this.permission = [],
        this.dm = true
    }

    async execute(bot, interaction) {
        const t = (key, ...args) => bot.lang.t(interaction.guildId, key, ...args);

        interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor(bot.config.embed.color)
                    .setTitle(t('command.ping.embed.title'))
                    .setDescription(t('command.ping.embed.pong'))
                    .addFields(
                        {
                            name: t('command.ping.embed.latency'),
                            value: `${bot.ws.ping}ms.`,
                            inline: false
                        },
                    )
                    .setTimestamp()
                    .setFooter({ text: bot.user.username, iconURL: `${bot.user.avatarURL()}` })
            ],
            flags: MessageFlags.Ephemeral
        });
    }
}

module.exports = command