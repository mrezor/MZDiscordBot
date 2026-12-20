const {
    ApplicationCommandOptionType,
    MessageFlags,
    PermissionFlagsBits
} = require('discord.js');
const en = require('../../structures/lang/locales/en.json');
const fr = require('../../structures/lang/locales/fr.json');

class command {
    constructor() {
        this.name = "language",
        this.description = en.command.language.description,
        this.descriptionLocalizations = {
            fr: fr.command.language.description
        },
        this.category = "⚙️ Utils",
        this.permission = [PermissionFlagsBits.Administrator],
        this.dm = false,
        this.options = [
            {
                name: en.command.language.options.language.name.toLowerCase(),
                description: en.command.language.options.language.description,
                type: ApplicationCommandOptionType.String,
                descriptionLocalizations: {
                    fr: fr.command.language.options.language.description
                },
                required: true,
                choices: [
                    {
                        name: 'Français',
                        value: 'fr'
                    },
                    {
                        name: 'English',
                        value: 'en'
                    }
                ]
            }
        ]
    }

    async execute(bot, interaction) {
        bot.lang.setLang(interaction.guildId, interaction.options.getString(en.command.language.options.language.name.toLowerCase()));

        interaction.reply({
            content: bot.lang.t(interaction.guildId, 'langManager.reply'),
            flags: MessageFlags.Ephemeral
        });
    }
}

module.exports = command