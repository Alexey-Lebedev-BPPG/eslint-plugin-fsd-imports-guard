const rule = require('../../../lib/rules/layer-imports');
const RuleTester = require('eslint').RuleTester;

const ruleTester = new RuleTester({
  languageOptions: {ecmaVersion: 2022, sourceType: 'module'},
});

const aliasOptionsReact = [{alias: '@', typeProject: 'react'}];
const aliasOptionsNext = [{alias: '@', typeProject: 'next'}];

ruleTester.run('layer-imports', rule, {
  invalid: [
    {
      code: "import { useLocation } from '@/features/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\providers',
      options: aliasOptionsReact,
    },
    {
      code: "import { useLocation } from '@/features/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\providers',
      options: aliasOptionsNext,
    },
    {
      code: "import { useLocation } from '@/widgets/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\providers',
      options: aliasOptionsReact,
    },
    {
      code: "import { useLocation } from '@/widgets/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\providers',
      options: aliasOptionsNext,
    },
    {
      code: "import { useLocation } from '@/widgets/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\providers',
      options: aliasOptionsReact,
    },
    {
      code: "import { useLocation } from '@/widgets/Article';",
      errors: [
        {data: {layers: 'shared,entities'}, messageId: 'invalidLayerImport'},
      ],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\providers',
      options: aliasOptionsNext,
    },
  ],

  valid: [
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/shared/Button.tsx';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\Article',
      options: aliasOptionsReact,
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/shared/Button.tsx';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\Article',
      options: aliasOptionsNext,
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/entities/Article';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\Article',
      options: aliasOptionsReact,
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/entities/Article';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\features\\Article',
      options: aliasOptionsNext,
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/widgets/Article';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\app\\providers',
      options: aliasOptionsReact,
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/widgets/Article';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\app-fsd\\providers',
      options: aliasOptionsNext,
    },
    {
      code: "import { useLocation } from 'react-router-dom';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\widgets\\pages',
      options: aliasOptionsReact,
    },
    {
      code: "import { useLocation } from 'react-router-dom';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\widgets\\pages-fsd',
      options: aliasOptionsNext,
    },
    {
      code: "import { useLocation } from 'redux';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\app\\providers',
      options: aliasOptionsReact,
    },
    {
      code: "import { useLocation } from 'redux';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\app-fsd\\providers',
      options: aliasOptionsNext,
    },
    {
      code: "import { StoreProvider } from '@/app/providers/StoreProvider';",
      filename: 'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\index.tsx',
      options: aliasOptionsReact,
    },
    {
      code: "import { StoreProvider } from '@/app-fsd/providers/StoreProvider';",
      filename: 'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\index.tsx',
      options: aliasOptionsNext,
    },
    {
      code: "import { StateSchema } from '@/app/providers/StoreProvider';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\Article.ts',
      options: [
        {
          alias: '@',
          ignoreImportPatterns: ['**/StoreProvider'],
          typeProject: 'react',
        },
      ],
    },
    {
      code: "import { StateSchema } from '@/app-fsd/providers/StoreProvider';",
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\test\\src\\entities\\Article.ts',
      options: [
        {
          alias: '@',
          ignoreImportPatterns: ['**/StoreProvider'],
          typeProject: 'next',
        },
      ],
    },
  ],
});
