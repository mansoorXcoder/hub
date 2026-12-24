import { writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { generateCodes, digest } from './codes.js';

const directory = resolve(process.argv[2] || '.');
if (directory.startsWith(resolve('..'))) throw Error('Choose a secure folder outside the repo.');
const codes = generateCodes();
const options = { mode: 0o600, flag: 'wx' };
writeFileSync(join(directory, 'Hub-backup-codes.txt'), codes.join('\n')+'\n', options);
writeFileSync(join(directory, 'Hub-seed.txt'), codes.map(digest).join(','), options);
