// place files you want to import through the `$lib` alias in this folder.
import { parse } from './parse/index.js';
import { generate } from './generate/index.js';

export function format(text: string): [string, string, boolean] {
  const numbers = parse(text);
  return generate(numbers);
}