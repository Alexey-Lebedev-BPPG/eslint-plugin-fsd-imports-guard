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
      plugins: ['import-checker'],
      rules: {
        'import-checker/layer-imports': 'error',
        'import-checker/path-checker': 'error',
        'import-checker/public-api-imports': 'error',
      },
    },
  },
  rules,
};

module.exports = plugin;
