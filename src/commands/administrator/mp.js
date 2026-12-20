const {
    ApplicationCommandOptionType,
    PermissionFlagsBits,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    LabelBuilder
} = require('discord.js');
const en = require('../../structures/lang/locales/en.json');
const fr = require('../../structures/lang/locales/fr.json');

class command {
    constructor() {
        this.name = "mp",
        this.description = en.command.mp.description,
        this.descriptionLocalizations = {
            fr: fr.command.mp.description
        },
        this.category = "👑 Administrator",
        this.permission = [PermissionFlagsBits.Administrator],
        this.dm = false,
        this.options = [
            {
                type: ApplicationCommandOptionType.User,
                name: en.command.mp.options.member.name.toLowerCase(),
                description: en.command.mp.options.member.description,
                descriptionLocalizations: {
                    fr: fr.command.mp.options.member.description
                },
                required: true
            },
        ]
    }

    async execute(bot, interaction) {
        const t = (key, ...args) => bot.lang.t(interaction.guildId, key, ...args);
        const member = interaction.options.getMember(en.command.mp.options.member.name.toLowerCase());

        const modal = new ModalBuilder()
            .setCustomId(`mpModal-${member.id}`)
            .setTitle(t('command.mp.modal.title'))
        
        const messageInput = new TextInputBuilder()
            .setCustomId('messageInput')
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        const messageLabel = new LabelBuilder()
            .setLabel(t('command.mp.modal.messageInput'))
            .setTextInputComponent(messageInput);

        modal.addLabelComponents(messageLabel);

        await interaction.showModal(modal);
    }
}

module.exports = command