import { randomBytes, createHash } from 'node:crypto';
export const generateCodes = () => Array.from({length: 10}, () => randomBytes(16).toString('hex').match(/.{8}/g).join('-'));
export const digest = value => createHash('sha256').update(value).digest('hex');
