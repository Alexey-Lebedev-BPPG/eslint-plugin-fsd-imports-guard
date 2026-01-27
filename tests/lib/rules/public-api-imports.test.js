const rule = require('../../../lib/rules/public-api-imports');
const RuleTester = require('eslint').RuleTester;

const ruleTester = new RuleTester({
  languageOptions: {ecmaVersion: 2022, sourceType: 'module'},
});

const aliasOptionsReact = [{alias: '@', typeProject: 'react'}];
const aliasOptionsNext = [{alias: '@', typeProject: 'next'}];

const testFilesPatterns = [
  '**/*.test.*',
  '**/*.spec.*',
  '**/StoreDecorator.tsx',
];

ruleTester.run('public-api-imports', rule, {
  invalid: [
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/model/file.ts';",
      errors: [{messageId: 'PUBLIC_ERROR'}],
      options: aliasOptionsReact,
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "@/entities/Article";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/model/file.ts';",
      errors: [{messageId: 'PUBLIC_ERROR'}],
      options: aliasOptionsNext,
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "@/entities/Article";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer, } from '@/entities/Article/testing/file.ts';",
      errors: [{messageId: 'PUBLIC_ERROR'}],
      filename:
        '/home/testUser/Рабочий стол/Work/src/entities/StoreDecorator.tsx',
      options: [{alias: '@', testFilesPatterns, typeProject: 'react'}],
      output:
        'import { addCommentFormActions, addCommentFormReducer, } from "@/entities/Article";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      errors: [{messageId: 'TESTING_PUBLIC_ERROR'}],
      filename: '/home/testUser/Рабочий стол/Work/src/entities/forbidden.ts',
      options: [{alias: '@', testFilesPatterns, typeProject: 'react'}],
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      errors: [{messageId: 'TESTING_PUBLIC_ERROR'}],
      filename: '/home/testUser/Рабочий стол/Work/src/entities/forbidden.ts',
      options: [{alias: '@', testFilesPatterns, typeProject: 'next'}],
    },
    {
      code: "import { someAction } from '@/widgets/SomeWidget/model/actions';",
      errors: [{messageId: 'PUBLIC_ERROR'}],
      filename: '/home/testUser/Рабочий стол/Work/src/widgets/SomeWidget.tsx',
      options: aliasOptionsReact,
      output: 'import { someAction } from "@/widgets/SomeWidget";',
    },
  ],
  valid: [
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '../../model/slice/addCommentForm';",
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article';",
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      filename: '/home/testUser/Рабочий стол/Work/src/entities/file.test.ts',
      options: [{alias: '@', testFilesPatterns, typeProject: 'react'}],
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      filename: '/home/testUser/Рабочий стол/Work/src/entities/file.test.ts',
      options: [{alias: '@', testFilesPatterns, typeProject: 'next'}],
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      filename:
        '/home/testUser/Рабочий стол/Work/src/entities/StoreDecorator.tsx',
      options: [{alias: '@', testFilesPatterns, typeProject: 'react'}],
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      filename:
        '/home/testUser/Рабочий стол/Work/src/entities/StoreDecorator.tsx',
      options: [{alias: '@', testFilesPatterns, typeProject: 'next'}],
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/testing';",
      filename: '/home/testUser/Рабочий стол/Work/src/entities/file.spec.ts',
      options: [{alias: '@', testFilesPatterns, typeProject: 'react'}],
    },
  ],
});
