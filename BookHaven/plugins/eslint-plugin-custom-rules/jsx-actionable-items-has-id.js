const desiredNodeList = [
  'Button',
  'TextField',
  'Checkbox',
  'IconButton',
  'Link',
  'SearchInput',
  'Select',
  'button',
  'input',
  'select',
  'a'
];

const isDesiredNode = (nodeName) => {
  for (const node of desiredNodeList) {
    if (nodeName === node) return true;
  }
};

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ensure that actionable React elements have id attribute',
    },
    fixable: "code",
    schema: []
  },
  create: (context) => {
    return {
      JSXOpeningElement: function (node) {
        if (isDesiredNode(node.name.name)) {
          const idAttribute = node.attributes.find(
            (attr) => attr.name.name === 'id'
          );

          if (!idAttribute) {
            context.report({
              node,
              message: 'ID is not specified',
            });
          }
        }
      }
    }
  },
};
