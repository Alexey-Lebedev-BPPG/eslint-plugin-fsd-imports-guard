'use strict';

const path = require('path');
const {isPathRelative} = require('../helpers');

const pathChecker = {
  create(context) {
    const {alias = '', typeProject = 'react'} = context.options[0] || {};

    const getIsWindowsOs = (currentFilePath) =>
      path.toNamespacedPath(currentFilePath).includes('\\');

    const getNormalizedCurrentFilePath = (currentFilePath) => {
      const fromNormalizedPath = path.toNamespacedPath(currentFilePath);
      const isWindowsOS = getIsWindowsOs(currentFilePath);
      const projectFrom = fromNormalizedPath.split('src')[1];
      return projectFrom?.split(isWindowsOS ? '\\' : '/').join('/');
    };

    const shouldBeRelative = (from, to, typeProject) => {
      const isReact = typeProject === 'react';

      const layers = isReact
        ? {
            entities: 'entities',
            features: 'features',
            pages: 'pages',
            shared: 'shared',
            widgets: 'widgets',
          }
        : {
            entities: 'entities',
            features: 'features',
            ['pages-fsd']: 'pages-fsd',
            shared: 'shared',
            widgets: 'widgets',
          };

      if (isPathRelative(to)) return false;

      const toArray = to.split('/');
      const toLayer = toArray[0];
      const toSlice = toArray[1];

      if (!toLayer || !toSlice || !layers[toLayer]) return false;

      const projectFrom = getNormalizedCurrentFilePath(from);
      if (!projectFrom) return false;

      const fromArray = projectFrom?.split('/');
      const fromLayer = fromArray?.[1];
      const fromSlice = fromArray?.[2];

      if (!fromLayer || !fromSlice || !layers[fromLayer]) return false;

      return toLayer === fromLayer && toSlice === fromSlice;
    };

    return {
      ImportDeclaration(node) {
        try {
          const valueNode = node.source.value;
          const importTo = alias
            ? valueNode.replace(`${alias}/`, '')
            : valueNode;

          const fromFilename = context.filename;

          if (shouldBeRelative(fromFilename, importTo, typeProject)) {
            const isWindowsOS = getIsWindowsOs(fromFilename);

            const normalizedPath = getNormalizedCurrentFilePath(fromFilename);

            if (!normalizedPath) return;

            const normalizedDir = normalizedPath
              .split('/')
              .slice(0, -1)
              .join('/');

            let relativePath = path
              .relative(`/${normalizedDir}`, `/${importTo}`)
              .split(isWindowsOS ? '\\' : '/')
              .join('/');

            if (!relativePath.startsWith('.')) {
              relativePath = './' + relativePath;
            }

            context.report({
              fix: (fixer) =>
                fixer.replaceText(node.source, `"${relativePath}"`),
              messageId: 'shouldBeRelative',
              node: node.source,
            });
          }
        } catch (error) {
          console.log('Error lint', error);
        }
      },
    };
  },
  meta: {
    docs: {
      description: 'feature sliced relative path checker',
      recommended: false,
    },
    fixable: 'code',
    messages: {
      shouldBeRelative:
        'В рамках одного слайса все пути должны быть относительными',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          alias: {type: 'string'},
          typeProject: {enum: ['react', 'next'], type: 'string'},
        },
        type: 'object',
      },
    ],

    type: 'suggestion',
  },
};

module.exports = pathChecker;
