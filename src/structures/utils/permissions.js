const { PermissionFlagsBits, PermissionsBitField } = require('discord.js');

const normalize = (name) => String(name).toLowerCase().replace(/[\s_-]/g, '');
const FLAGS = new Map(Object.keys(PermissionFlagsBits).map((name) => [normalize(name), name]));

function resolve(permission) {
    const list = (Array.isArray(permission) ? permission : [permission])
        .filter((p) => p !== undefined && p !== null);

    const flags = [];
    const invalid = [];
    for (const entry of list) {
        if (typeof entry === 'bigint') {
            flags.push(...new PermissionsBitField(entry).toArray());
            continue;
        }
        const key = normalize(entry);
        if (key === '' || key === 'none') continue;
        const flag = FLAGS.get(key);
        if (flag) flags.push(flag);
        else invalid.push(String(entry));
    }
    return { flags: [...new Set(flags)], invalid };
}

function check(memberPermissions, permission) {
    const { flags, invalid } = resolve(permission);
    if (invalid.length) return { allowed: false, missing: [], invalid };
    if (!flags.length) return { allowed: true, missing: [], invalid: [] };

    const missing = flags.filter((flag) => !memberPermissions?.has(PermissionFlagsBits[flag]));
    return { allowed: missing.length === 0, missing, invalid: [] };
}

function toDefaultMemberPermissions(permission) {
    const { flags, invalid } = resolve(permission);
    if (invalid.length || !flags.length) return null;
    return new PermissionsBitField(flags.map((f) => PermissionFlagsBits[f])).bitfield.toString();
}

module.exports = { resolve, check, toDefaultMemberPermissions };