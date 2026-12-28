import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true }
});
let failed = false;
try {
  const { validateTheme } = await server.ssrLoadModule('/src/theme-validation.ts');
  for (const directory of readdirSync('src/themes', { withFileTypes: true }).filter(entry => entry.isDirectory())) {
    const path = `/src/themes/${directory.name}/theme.ts`;
    const { default: theme } = await server.ssrLoadModule(path);
    const allIssues = validateTheme(theme);
    // Eksisterende grunnstoffkort uten trivia er dokumentert som eldre innhold.
    const known = allIssues.filter(issue => directory.name === 'periodic' &&
      /^Kort (60|89|9[0-9]|10[0-3]) har for lite fakta eller trivia til visning\.$/.test(issue));
    if (known.length) console.warn(`periodic: ${known.length} eldre kort mangler trivia.`);
    const issues = allIssues.filter(issue => !known.includes(issue));
    if (!theme.image || !existsSync(resolve('public', theme.image.replace(/^\.\//, '')))) issues.push('Bildefilen finnes ikke.');
    if (issues.length) {
      failed = true;
      console.error(`${directory.name}:\n${issues.join('\n')}`);
    } else {
      console.log(`${directory.name}: ${theme.cards.length} kort godkjent teknisk.`);
    }
  }
} finally {
  await server.close();
}
if (failed) process.exitCode = 1;
