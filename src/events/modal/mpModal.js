const {
    Events,
    EmbedBuilder,
    MessageFlags,
} = require('discord.js');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, bot) {
        if (!interaction.isModalSubmit()) return;

        if (interaction.customId.startsWith("mpModal-")) {
            const t = (key, ...args) => bot.lang.t(interaction.guildId, key, ...args);
            const [, userId] = interaction.customId.split("-");
            const message = interaction.fields.getTextInputValue("messageInput");

            const member = await interaction.guild.members.fetch(userId).catch(() => null);
            if (!member) return;

            await member.send(message).catch(err => {})

            await interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(bot.config.embed.color)
                        .setTimestamp()
                        .setTitle(t('command.mp.embed.title'))
                        .setDescription(t('command.mp.embed.description', member))
                        .setFooter({
                            text: bot.user.username,
                            iconURL: `${bot.user.avatarURL()}`
                        })
                ],
                flags: MessageFlags.Ephemeral
            })
        }
    }
}