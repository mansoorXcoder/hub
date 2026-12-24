import { createServer } from 'node:http';
import { timingSafeEqual, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { content } from './defaults.js';

const origin = 'http://127.0.0.1:4356';
const password = process.env.HUB_ADMIN_PASSWORD || randomBytes(20).toString('base64url');
if (password.length < 16) throw Error('Use at least 16 characters.');

function save(file, bytes) {
  const temp = file + '.' + randomBytes(10).toString('hex');
  writeFileSync(temp, bytes, { flag: 'wx' });
  renameSync(temp, file);
}
const path = 'src/data/owner.json';
let original = readFileSync(path, 'utf8');
const token = Buffer.from('Bearer ' + password);
createServer(async (req, res) => {
  function send(code, data = '', type = 'text/plain') {
    res.writeHead(code, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control':'no-store',
      'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; connect-src 'self'; frame-ancestors 'none'; form-action 'none'" });
    res.end(data);
  }
  if ('http://' + req.headers.host !== origin) return send(403);
  if (req.method === 'GET' && req.url === '/') return send(200, readFileSync('scripts/admin.html'), 'text/html');
  const auth = Buffer.from(req.headers.authorization || '');
  if (req.method !== 'POST' || req.headers.origin !== origin || auth.length !== token.length ||
      !timingSafeEqual(auth, token)) return send(403, 'Access denied');
  try {
    if (req.url === '/read') return send(200, JSON.stringify(content), 'application/json');
    const chunks = [];
    let length = 0;
    for await (const chunk of req) {
      length += chunk.length;
      if (length > 1500000) return send(413, 'File too large');
      chunks.push(chunk);
    }
    const bytes = Buffer.concat(chunks);
    if (req.url === '/photo') {
      if (bytes.subarray(0,8).toString('hex') !== '89504e470d0a1a0a') return send(400,'Expected PNG');
      save('src/assets/profile/mansoor.png', bytes);
    } else {
      const section = req.url.slice(1);
      if (!Object.hasOwn(content, section)) return send(404);
      const value = JSON.parse(bytes);
      if (!value || typeof value !== 'object' || Array.isArray(value) !== Array.isArray(content[section]))
        return send(400,'Incorrect section type');
      if (Array.isArray(value) && value.some(item => !item?.id || typeof item !== 'object'))
        return send(400,'Every entry needs an id');
      if (readFileSync(path,'utf8') !== original) return send(409,'File changed. Restart admin.');
      const next = JSON.stringify({...JSON.parse(original), [section]:value}, null, 2) + '\n';
      save(path, next);
      original = next;
      content[section] = value;
    }
    send(200,'Saved locally. Rebuild before publishing.');
  } catch { send(400,'Unable to save. Check your data.'); }
}).listen(4356, '127.0.0.1', () => {
  console.log(origin);
  if (!process.env.HUB_ADMIN_PASSWORD) console.log('Session password:', password);
});
