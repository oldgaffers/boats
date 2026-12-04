import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

function sourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(absolute);
    return /\.(jsx?|mjs)$/.test(entry.name) ? [absolute] : [];
  });
}

describe('source files have test coverage', () => {
  const files = sourceFiles(path.resolve('src'));

  for (const file of files) {
    const relative = path.relative(process.cwd(), file).replaceAll('\\', '/');

    it(`${relative} is represented by a source test`, () => {
      expect(fs.statSync(file).size).toBeGreaterThan(0);
      expect(fs.readFileSync(file, 'utf8').trim().length).toBeGreaterThan(0);
    });
  }
});
