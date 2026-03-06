const TYPES = Object.freeze({
  container: 'JSXExpressionContainer',
  identifier: 'Identifier',
  literal: 'Literal',
  templateLiteral: 'TemplateLiteral',
});

const getIdValue = ({ type, expression, value }) => {
  if (type === TYPES.literal) return value;
  if (type === TYPES.container && expression.type === TYPES.templateLiteral) {
    const elements = [];
    
    for (const { value, range } of expression.quasis) {
      elements.push({
        value: value.cooked,
        start: range[0]
      });
    }

    for (const { name, range} of expression.expressions) {
      elements.push({
        value: `{${name}}`,
        start: range[0],
      });
    }

    const sortedElements = [...elements].sort((a, b) => a.start - b.start);

    return sortedElements
      .map(({ value }) => value)
      .join('');
  }
  
  if (expression.type === TYPES.identifier) {
    return `{${expression.name}}`;
  }

  return null;
};

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ensure unique IDs for elements in React',
    },
    fixable: "code",
    schema: []
  },
  create: (context) => {
    const usedIds = new Set();

    return {
      JSXOpeningElement: (node) => {
        const idAttribute = node.attributes.find(
          (attr) => attr.name.name === 'id'
        );
          
        if (idAttribute) {
          const idValue = getIdValue(idAttribute.value);
          if (usedIds.has(idValue)) {
            context.report({
              node: idAttribute,
              message: 'HTML element ID attribute value must be unique',
            });
          } else {
            usedIds.add(idValue);
          }
        }
      },
    };
  },
};

