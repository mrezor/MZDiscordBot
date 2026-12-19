const {
    EmbedBuilder,
    MessageFlags
} = require('discord.js');

class command {
    constructor() {
        this.name = "ping",
        this.description = "Allows you to see the bot's ping",
        this.category = "⚙️ Utils",
        this.permission = ["None"],
        this.dm = true
    }

    async execute(bot, interaction) {
        interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor(bot.config.embed.color)
                    .setTitle('Ping')
                    .setDescription("🏓 Pong")
                    .addFields(
                        {
                            name: '🔧 • Latency :',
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