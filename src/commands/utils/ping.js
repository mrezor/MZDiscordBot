const {
    EmbedBuilder,
    MessageFlags
} = require('discord.js');

class command {
    constructor() {
        this.name = "ping",
        this.description = "Allows you to see the bot's ping",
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
                    .setTitle(t('command.ping.title'))
                    .setDescription(t('command.ping.pong'))
                    .addFields(
                        {
                            name: t('command.ping.latency'),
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