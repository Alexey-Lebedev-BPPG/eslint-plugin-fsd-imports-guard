# eslint-plugin-fsd-imports-guard

plugin for production project

## Installation

You'll first need to install [ESLint](https://eslint.org/):

```sh
npm i eslint --save-dev
```

Next, install `eslint-plugin-fsd-imports-guard`:

```sh
npm install eslint-plugin-fsd-imports-guard --save-dev
```

## Usage

Add `fsd-imports-guard` to the plugins section of your `.eslintrc` configuration file. You can omit the `eslint-plugin-` prefix:

```json
{
  "plugins": ["fsd-imports-guard"]
}
```

Then configure the rules you want to use under the rules section.

```json
{
  "rules": {
    "fsd-imports-guard/rule-name": 2
  }
}
```

## Rules

<!-- begin auto-generated rules list -->

🔧 Automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/user-guide/command-line-interface#--fix).

| Name                                                   | Description                                    | 🔧  |
| :----------------------------------------------------- | :--------------------------------------------- | :-- |
| [layer-imports](docs/rules/layer-imports.md)           | Проверка импортов между слоями FSD архитектуры |     |
| [path-checker](docs/rules/path-checker.md)             | feature sliced relative path checker           | 🔧  |
| [public-api-imports](docs/rules/public-api-imports.md) | Проверка импортов из Public API                | 🔧  |

<!-- end auto-generated rules list -->
