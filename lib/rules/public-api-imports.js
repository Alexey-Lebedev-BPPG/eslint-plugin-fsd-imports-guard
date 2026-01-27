const {isPathRelative} = require('../helpers');
const micromatch = require('micromatch');

const PUBLIC_ERROR = 'PUBLIC_ERROR';
const TESTING_PUBLIC_ERROR = 'TESTING_PUBLIC_ERROR';

const publicApiImports = {
  create(context) {
    const {
      alias = '',
      testFilesPatterns = [],
      typeProject = 'react',
    } = context.options[0] || {};

    const isReact = typeProject === 'react';

    const checkingLayers = isReact
      ? {
          entities: 'entities',
          features: 'features',
          pages: 'pages',
          widgets: 'widgets',
        }
      : {
          entities: 'entities',
          features: 'features',
          ['pages-fsd']: 'pages-fsd',
          widgets: 'widgets',
        };

    return {
      ImportDeclaration(node) {
        const valueNode = node.source.value;
        const importTo = alias ? valueNode.replace(`${alias}/`, '') : valueNode;

        if (isPathRelative(importTo)) return;

        const segments = importTo.split('/');

        const layer = segments[0];
        const slice = segments[1];

        if (!checkingLayers[layer]) return;

        const isImportNotFromPublicApi = segments.length > 2;

        const isTestingPublicApi =
          segments[2] === 'testing' && segments.length < 4;
        if (isImportNotFromPublicApi && !isTestingPublicApi) {
          context.report({
            fix: (fixer) =>
              fixer.replaceText(node.source, `"${alias}/${layer}/${slice}"`),
            messageId: PUBLIC_ERROR,
            node: node.source,
          });
        }

        if (isTestingPublicApi) {
          const currentFilePath = context.filename;
          const isCurrentFileTesting = testFilesPatterns.some((pattern) =>
            micromatch.isMatch(currentFilePath, pattern),
          );

          if (!isCurrentFileTesting) {
            context.report({
              messageId: TESTING_PUBLIC_ERROR,
              node: node.source,
            });
          }
        }
      },
    };
  },
  meta: {
    docs: {
      description: 'Проверка импортов из Public API',
      recommended: false,
    },
    fixable: 'code',
    messages: {
      [PUBLIC_ERROR]:
        'Абсолютный импорт разрешен только из Public API (index.ts)',
      [TESTING_PUBLIC_ERROR]:
        'Тестовые данные необходимо импортировать из publicApi/testing.ts',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          alias: {type: 'string'},
          testFilesPatterns: {items: {type: 'string'}, type: 'array'},
          typeProject: {enum: ['react', 'next'], type: 'string'},
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
};

module.exports = publicApiImports;
