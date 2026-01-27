const layerImports = require('./rules/layer-imports');
const pathChecker = require('./rules/path-checker');
const publicApiImports = require('./rules/public-api-imports');

const rules = {
  'layer-imports': layerImports,
  'path-checker': pathChecker,
  'public-api-imports': publicApiImports,
};

const plugin = {
  configs: {
    recommended: {
      plugins: ['fsd-imports-guard'],
      rules: {
        'fsd-imports-guard/layer-imports': 'error',
        'fsd-imports-guard/path-checker': 'error',
        'fsd-imports-guard/public-api-imports': 'error',
      },
    },
  },
  rules,
};

module.exports = plugin;
