export default {
  "*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}": [
    "oxlint --config oxlint.config.ts --fix --no-error-on-unmatched-pattern",
    "oxfmt --no-error-on-unmatched-pattern",
  ],
  "CHANGELOG.md": ["oxfmt", "node scripts/changelog.mjs --check"],
  "!(*.js|*.jsx|*.ts|*.tsx|*.mjs|*.mts|*.cjs|*.cts|CHANGELOG.md)": "oxfmt --no-error-on-unmatched-pattern",
};
