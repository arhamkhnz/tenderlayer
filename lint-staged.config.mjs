export default {
  "*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}": [
    "oxlint --config oxlint.config.ts --fix --no-error-on-unmatched-pattern",
    "oxfmt --no-error-on-unmatched-pattern",
  ],
  "!(*.js|*.jsx|*.ts|*.tsx|*.mjs|*.mts|*.cjs|*.cts)": "oxfmt --no-error-on-unmatched-pattern",
};
