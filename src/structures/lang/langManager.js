const fs = require('fs');
const path = require('path');

class LangManager {
  constructor({ defaultLang = 'fr', localesDir, dbPath } = {}) {
    this.defaultLang = defaultLang;
    this.localesDir = localesDir ?? path.join(__dirname, 'locales');
    this.dbPath = dbPath ?? path.join(__dirname, 'languages.json');
    fs.mkdirSync(path.dirname(this.dbPath), { recursive: true });
    this.locales = {};
    this.guildLangs = {};

    this.loadLocales();
    this.loadDatabase();
  }

  loadLocales() {
    for (const file of fs.readdirSync(this.localesDir)) {
      if (!file.endsWith('.json')) continue;
      const code = file.replace('.json', '');
      this.locales[code] = JSON.parse(
        fs.readFileSync(path.join(this.localesDir, file), 'utf8')
      );
    }
  }

  loadDatabase() {
    if (fs.existsSync(this.dbPath)) {
      this.guildLangs = JSON.parse(fs.readFileSync(this.dbPath, 'utf8'));
    }
  }

  saveDatabase() {
    fs.writeFileSync(this.dbPath, JSON.stringify(this.guildLangs, null, 2));
  }

  get languages() {
    return Object.keys(this.locales);
  }

  getLang(guildId) {
    return this.guildLangs[guildId] ?? this.defaultLang;
  }

  setLang(guildId, lang) {
    if (!this.locales[lang]) throw new Error(`Langue inconnue : ${lang}`);
    this.guildLangs[guildId] = lang;
    this.saveDatabase();
  }

  resolve(lang, key) {
    const value = key
      .split('.')
      .reduce((obj, part) => obj?.[part], this.locales[lang]);
    return typeof value === 'string' ? value : undefined;
  }

  t(guildId, key, ...args) {
    const lang = this.getLang(guildId);
    let text =
      this.resolve(lang, key) ??
      this.resolve(this.defaultLang, key) ??
      key;

    const isPlainObject = (v) =>
      v !== null &&
      typeof v === 'object' &&
      Object.getPrototypeOf(v) === Object.prototype;

    let named = {};
    if (args.length && isPlainObject(args[0])) {
      named = args.shift();
    }

    for (const [name, value] of Object.entries(named)) {
      text = text.replaceAll(`{${name}}`, () => String(value));
    }

    let i = 0;
    text = text.replace(/%%|%s/g, (match) => {
      if (match === '%%') return '%';
      if (i >= args.length) return match;
      return String(args[i++]);
    });

    return text;
  }
}

module.exports = LangManager;