module.exports = {
  '*.{js,jsx,ts,tsx}': ['bunx prettier --write', 'bunx eslint --fix'],
  '*.{json,md,yml,yaml,css}': ['bunx prettier --write'],
};
