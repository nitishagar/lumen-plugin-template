/**
 * Example lumen plugin rule: flags pages drowning in links.
 *
 * A plugin is a local module exporting rules. Wire it in lumen.config.json:
 *   { "plugins": ["./lumen-rules.mjs"] }
 * Full guide: https://nitishagar.github.io/lumen/docs/plugins/
 */
export const myRule = {
  id: 'my-rule', // unique, kebab-case
  severity: 'warning', // error | warning | info
  categories: ['custom'], // --only <category> runs it
  // page: url/status/headers/dom/bytes/timingMs. Rules NEVER fetch.
  async check(page, o) {
    void o;
    return page.dom('a[href]').length > 500
      ? [
          {
            ruleId: 'my-rule',
            severity: 'warning',
            message: '500+ links on one page',
            evidence: { selector: 'a[href]' },
            fixHint: 'prune the link list to what users actually click',
          },
        ]
      : [];
  },
};
