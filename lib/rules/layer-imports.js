const path = require('path');
const {isPathRelative} = require('../helpers');
const micromatch = require('micromatch');

const layerImports = {
  create(context) {
    const {
      alias = '',
      ignoreImportPatterns = [],
      typeProject = 'react',
    } = context.options[0] || {};

    const isReact = typeProject === 'react';

    const layers = isReact
      ? {
          app: ['pages', 'widgets', 'features', 'shared', 'entities'],
          entities: ['shared', 'entities'],
          features: ['shared', 'entities'],
          pages: ['widgets', 'features', 'shared', 'entities'],
          shared: ['shared'],
          widgets: ['features', 'shared', 'entities'],
        }
      : {
          ['app-fsd']: [
            'pages-fsd',
            'widgets',
            'features',
            'shared',
            'entities',
          ],
          entities: ['shared', 'entities'],
          features: ['shared', 'entities'],
          ['pages-fsd']: ['widgets', 'features', 'shared', 'entities'],
          shared: ['shared'],
          widgets: ['features', 'shared', 'entities'],
        };

    const availableLayers = isReact
      ? {
          app: 'app',
          entities: 'entities',
          features: 'features',
          pages: 'pages',
          shared: 'shared',
          widgets: 'widgets',
        }
      : {
          ['app-fsd']: 'app-fsd',
          entities: 'entities',
          features: 'features',
          ['pages-fsd']: 'pages-fsd',
          shared: 'shared',
          widgets: 'widgets',
        };

    const getCurrentFileLayer = () => {
      const currentFilePath = context.filename;
      const normalizedPath = path.toNamespacedPath(currentFilePath);
      const projectPath = normalizedPath.split('src')[1];

      if (!projectPath) return null;

      const isWindowsOS = projectPath?.includes('\\');
      const segments = projectPath?.split(isWindowsOS ? '\\' : '/');
      return segments?.[1];
    };

    const getImportLayer = (value) => {
      const importPath = alias ? value.replace(`${alias}/`, '') : value;
      const segments = importPath.split('/');
      return segments[0];
    };

    return {
      ImportDeclaration(node) {
        const importPath = node.source.value;
        const currentFileLayer = getCurrentFileLayer();
        const importLayer = getImportLayer(importPath);

        if (!currentFileLayer || isPathRelative(importPath)) return;

        if (!availableLayers[importLayer] || !availableLayers[currentFileLayer])
          return;

        const isIgnored = ignoreImportPatterns.some((pattern) =>
          micromatch.isMatch(importPath, pattern),
        );

        if (isIgnored) return;

        if (!layers[currentFileLayer].includes(importLayer)) {
          context.report({
            data: {layers: layers[currentFileLayer]?.join(',') || ''},
            messageId: 'invalidLayerImport',
            node: node.source,
          });
        }
      },
    };
  },
  meta: {
    docs: {
      description: 'Проверка импортов между слоями FSD архитектуры',
      recommended: false,
    },
    fixable: undefined,
    messages: {
      invalidLayerImport:
        'Слой может импортировать в себя только нижележащие слои [{{ layers }}]',
    },

    schema: [
      {
        additionalProperties: false,
        properties: {
          alias: {type: 'string'},
          ignoreImportPatterns: {items: {type: 'string'}, type: 'array'},
          typeProject: {enum: ['react', 'next'], type: 'string'},
        },
        type: 'object',
      },
    ],

    type: 'suggestion',
  },
};

module.exports = layerImports;
