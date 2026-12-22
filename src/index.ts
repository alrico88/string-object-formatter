/**
 * Python-inspired named template formatter for replacing placeholders in strings
 * using an object's key-value pairs.
 */
export default class Formatter {
  /** Starting delimiter for placeholders (e.g. `'{'`). */
  public startDelimiter: string;

  /** Ending delimiter for placeholders (e.g. `'}'`). */
  public endDelimiter: string;

  /**
   * Creates an instance of `Formatter`.
   *
   * @param startDelimiter - Starting delimiter for placeholders (default: `'{'`).
   * @param endDelimiter - Ending delimiter for placeholders (default: `'}'`).
   * @param _silent - Deprecated unused flag kept for backwards compatibility.
   */
  public constructor(startDelimiter = '{', endDelimiter = '}', _silent = false) {
    this.startDelimiter = startDelimiter;
    this.endDelimiter = endDelimiter;
  }

  /**
   * Wraps a key with the configured start and end delimiters.
   */
  private getLookUpStr(str: string): string {
    return `${this.startDelimiter}${str}${this.endDelimiter}`;
  }

  /**
   * Formats a string by replacing placeholders with values from `formatItems`.
   *
   * @param stringToFormat - Template string containing placeholders to replace.
   * @param formatItems - Key-value map of placeholder names and replacement values.
   * @returns The formatted string.
   * @example
   * ```ts
   * const formatter = new Formatter();
   * formatter.format('example_{toReplace}', { toReplace: 'replaced' });
   * // => 'example_replaced'
   * ```
   */
  public format(stringToFormat: string, formatItems: Record<string, string | number>): string {
    let str = `${stringToFormat}`;

    for (const [prop, value] of Object.entries(formatItems)) {
      const lookUp = this.getLookUpStr(prop);
      const hasExpression = str.includes(lookUp);
      if (hasExpression) {
        str = str.replace(new RegExp(lookUp, 'gi'), `${value}`);
      }
    }

    return str;
  }
}
