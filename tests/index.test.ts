import { describe, expect, test } from 'vitest';
import Formatter from '../src/index.ts';

const textToFormatDefault = 'This {a} should {b} {c}';
const textToFormatCustom = 'This {{a}} should {{b}} {{c}}';
const result = 'This test should execute successfully';

const formatterObj = {
  a: 'test',
  b: 'execute',
  c: 'successfully',
};

describe('Formatter', () => {
  test('replaces text based on default delimiters', () => {
    const formatter = new Formatter();
    expect(formatter.format(textToFormatDefault, formatterObj)).toBe(result);
  });

  test('replaces text based on custom delimiters', () => {
    const formatter = new Formatter('{{', '}}');
    expect(formatter.format(textToFormatCustom, formatterObj)).toBe(result);
  });

  test('replaces all occurrences based on default delimiters', () => {
    const formatter = new Formatter();
    const str = textToFormatDefault.concat(textToFormatDefault);
    expect(formatter.format(str, formatterObj)).toBe(result.concat(result));
  });

  test('replaces numeric values', () => {
    const formatter = new Formatter();
    expect(formatter.format('Item {count}: {name}', { count: 42, name: 'widget' })).toBe(
      'Item 42: widget'
    );
  });

  test('leaves string unchanged and does not throw when expressions are not found', () => {
    const formatter = new Formatter();
    expect(() =>
      formatter.format(textToFormatDefault, { unexistingExpression: 'Hello' })
    ).not.toThrow();
    expect(formatter.format(textToFormatDefault, { unexistingExpression: 'Hello' })).toBe(
      textToFormatDefault
    );
  });
});
