module.exports = {
  rules: {
    'jsx-unique-ids': require('./jsx-unique-ids'),
    'jsx-actionable-items-has-id': require('./jsx-actionable-items-has-id'),
  },
  configs: {
    recommended: {
      plugins: ['custom-rules']
    },
    rules: {
      'jsx-custom-rules/unique-ids': 'error',
      'jsx-actionable-items-has-id': 'warn'
    }
  }
};
