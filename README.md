# lumen plugin template

Starter for [lumen](https://github.com/nitishagar/lumen) audit-rule plugins —
copy this repo, rename the rule, run the tests.

```bash
npm install
npm test                 # 2 tests, zero network (official test kit, node:test runner)
npx -y @lumen-seo/cli audit https://example.com --max-pages 3   # uses lumen.config.json plugins
```

Any runner works — the `@lumen-seo/audit/testing` kit (`makePage`,
`FakeFetcher`, `makeTestDeps`) is runner-agnostic.

- `lumen-rules.mjs` — the example rule (flags 500+ links on a page).
- `lumen-rules.test.mjs` — offline tests via `@lumen-seo/audit/testing`.
- `lumen.config.json` — wires the plugin into audits run from this directory.

Guide: https://nitishagar.github.io/lumen/docs/plugins/
