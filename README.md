# string-object-formatter

Python-inspired named template formatter to replace placeholders inside a string using an object's key-value pairs.

## Installation

```bash
npm i string-object-formatter
```

Supports both ESM and CommonJS. Requires Node.js `>=24`.

## Usage

### ESM

```ts
import Formatter from 'string-object-formatter';

const formatter = new Formatter();
const formatted = formatter.format('My name is {firstName} {lastName}', {
  firstName: 'John',
  lastName: 'Doe',
});
// => 'My name is John Doe'
```

### CommonJS

```js
const Formatter = require('string-object-formatter');

const formatter = new Formatter();
const formatted = formatter.format('My name is {firstName} {lastName}', {
  firstName: 'John',
  lastName: 'Doe',
});
// => 'My name is John Doe'
```

### Custom delimiters

```ts
import Formatter from 'string-object-formatter';

const formatter = new Formatter('{{', '}}');
const formatted = formatter.format('My name is {{firstName}} {{lastName}}', {
  firstName: 'John',
  lastName: 'Doe',
});
// => 'My name is John Doe'
```

## API

### `new Formatter(startDelimiter?, endDelimiter?)`

Creates a new `Formatter` instance.

| Parameter        | Type     | Default | Description                          |
| ---------------- | -------- | ------- | ------------------------------------ |
| `startDelimiter` | `string` | `'{'`   | Starting delimiter for placeholders. |
| `endDelimiter`   | `string` | `'}'`   | Ending delimiter for placeholders.   |

### Properties

- `startDelimiter: string` — Starting delimiter for placeholders.
- `endDelimiter: string` — Ending delimiter for placeholders.

### `formatter.format(stringToFormat, formatItems)`

Replaces placeholders in `stringToFormat` with matching values from `formatItems`.

| Parameter        | Type                               | Description                                    |
| ---------------- | ---------------------------------- | ---------------------------------------------- |
| `stringToFormat` | `string`                           | Template string containing placeholders.       |
| `formatItems`    | `Record<string, string \| number>` | Key-value map of placeholder names and values. |

**Returns:** `string` — The formatted string.
