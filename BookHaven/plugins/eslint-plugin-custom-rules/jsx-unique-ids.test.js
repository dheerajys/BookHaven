const { RuleTester } = require('eslint');
const rule = require('./jsx-unique-ids');

const ruleTester = new RuleTester({
  parserOptions: {
    ecmaVersion: 'latest',
    ecmaFeatures: { jsx: true }
  }
});

ruleTester.run('unique-ids', rule, {
  valid: [
    {
      code: '<><button id="unique"></button><button id="unique1"></button></>',
    },
  ],
  invalid: [
    {
      code: '<><button id="not-unique"></button><button id="not-unique"></button></>',
      errors: ['HTML element ID attribute value must be unique'],
    },
  ],
});
