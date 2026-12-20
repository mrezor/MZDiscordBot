const {
    Events,
    MessageFlags
} = require("discord.js");
const permissions = require('../../structures/utils/permissions');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, bot) {
        try {
            if(!interaction.isCommand()) return;
            if(interaction.isStringSelectMenu()) return;
            
            const command = bot.commands.get(interaction.command.name);
            if(!command) return;

            const t = (key, ...args) => bot.lang.t(interaction.guildId, key, ...args);
            const deny = (content) => interaction.reply({ content, flags: MessageFlags.Ephemeral });

            if (!command.dm && !interaction.inGuild()) {
                return deny(t('permission.dmDisabled'));
            }

            if (interaction.inGuild()) {
                const { allowed, missing, invalid } = permissions.check(interaction.memberPermissions, command.permission);

                if (!allowed) {
                    if (invalid.length) {
                        console.error(`[${command.name}] Unknown permission: ${invalid.join(', ')}`);
                        return deny(t('permission.invalid'));
                    }
                    return deny(t('permission.missing', { permissions: missing.map((p) => `\`${p}\``).join(', ') }));
                }
            }
            
            await command.execute(bot, interaction);
        } catch (error) {
            console.error(error);
        }
    }
}