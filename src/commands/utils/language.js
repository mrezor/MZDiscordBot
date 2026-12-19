const {
    ApplicationCommandOptionType,
    MessageFlags,
    PermissionFlagsBits
} = require('discord.js');

class command {
    constructor() {
        this.name = "language",
        this.description = "Allows you to configure the bot's language on your server.",
        this.category = "⚙️ Utils",
        this.permission = [PermissionFlagsBits.Administrator],
        this.dm = false,
        this.options = [
            {
                name: "lang", 
                description: "Language",
                type: ApplicationCommandOptionType.String,
                required: true,
                choices: [
                    { name: 'Français', value: 'fr'},
                    { name: 'English', value: 'en'}
                ]
            }
        ]
    }

    async execute(bot, interaction) {
        bot.lang.setLang(interaction.guildId, interaction.options.getString('lang'));

        interaction.reply({
            content: bot.lang.t(interaction.guildId, 'langManager.reply'),
            flags: MessageFlags.Ephemeral
        });
    }
}

module.exports = command