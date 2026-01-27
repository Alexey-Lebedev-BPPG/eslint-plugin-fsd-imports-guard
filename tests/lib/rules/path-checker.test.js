const rule = require('../../../lib/rules/path-checker');
const RuleTester = require('eslint').RuleTester;

const ruleTester = new RuleTester({
  languageOptions: {ecmaVersion: 2022, sourceType: 'module'},
});

ruleTester.run('path-checker', rule, {
  invalid: [
    {
      code: 'import { addCommentFormActions, addCommentFormReducer} from "entities/Article/model/slice/addCommentForm";',
      errors: [{messageId: 'shouldBeRelative'}],
      filename: '/home/testUser/Рабочий стол/Work/src/entities/Article',
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "./Article/model/slice/addCommentForm";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/model/slice/addCommentForm';",
      errors: [{messageId: 'shouldBeRelative'}],
      filename: '/home/testUser/Рабочий стол/Work/src/entities/Article',
      options: [{alias: '@', typeProject: 'react'}],
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "./Article/model/slice/addCommentForm";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/entities/Article/model/slice/addCommentForm';",
      errors: [{messageId: 'shouldBeRelative'}],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\GOOD_COURSE_test\\src\\entities\\Article',
      options: [{alias: '@', typeProject: 'react'}],
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "./Article/model/slice/addCommentForm";',
    },
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '@/pages-fsd/Article/model/slice/addCommentForm';",
      errors: [{messageId: 'shouldBeRelative'}],
      filename:
        'C:\\Users\\tim\\Desktop\\javascript\\GOOD_COURSE_test\\src\\pages-fsd\\Article',
      options: [{alias: '@', typeProject: 'next'}],
      output:
        'import { addCommentFormActions, addCommentFormReducer} from "./Article/model/slice/addCommentForm";',
    },
  ],
  valid: [
    {
      code: "import { addCommentFormActions, addCommentFormReducer} from '../../model/slice/addCommentForm';",
      filename: '/home/testUser/Рабочий стол/Work/src/entities/Article.ts',
    },
  ],
});
