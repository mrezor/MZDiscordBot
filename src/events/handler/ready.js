const {
    Events
} = require("discord.js");
const permissions = require('../../structures/utils/permissions');

module.exports = {
    name: Events.ClientReady,
    execute(bot) {
        bot.application.commands.set(bot.commands.map(({ execute, permission, category, dm, ...data }) => ({
            ...data,
            defaultMemberPermissions: permissions.toDefaultMemberPermissions(permission),
            dmPermission: Boolean(dm)
        })));
    }
}