const { RuleTester } = require('eslint');
const rule = require('./jsx-actionable-items-has-id');

const ruleTester = new RuleTester({
  parserOptions: {
    ecmaVersion: 'latest',
    ecmaFeatures: { jsx: true }
  }
});

ruleTester.run('actionable-items-has-id', rule, {
  valid: [
    {
      code: '<Button id="unique"></Button>',
    },
  ],
  invalid: [
    {
      code: '<Button></Button>',
      errors: ['ID is not specified'],
    },
  ],
});
