import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { isAbsolute } from 'node:path';
import { content } from './defaults.js';
import { generateCodes, digest } from './codes.js';

const { HUB_ORIGIN: origin, HUB_ADMIN_PASSWORD: password, HUB_DB: path, HUB_SEED: seed } = process.env;
if (!origin?.startsWith('https://') || new URL(origin).origin !== origin ||
    !password || password.length < 24 || !path || !isAbsolute(path)) throw Error('Check owner service settings.');
process.umask(0o077);
const db = new DatabaseSync(path);
db.exec('CREATE TABLE IF NOT EXISTS store (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
const read = key => JSON.parse(db.prepare('SELECT value FROM store WHERE key=?').get(key)?.value ?? 'null');
const put = (key, value) => db.prepare('INSERT OR REPLACE INTO store VALUES (?,?)').run(key, JSON.stringify(value));
if (!read('codes')) {
  const hashes = seed?.trim().split(',') || [];
  if (new Set(hashes).size !== 10 || hashes.length !== 10 || hashes.some(x => !/^[a-f0-9]{64}$/.test(x))) throw Error('Initialize HUB_SEED');
  put('codes', hashes);
}
const sessions = new Map();
const page = readFileSync('scripts/admin.html','utf8').replace('const hosted = false;', 'const hosted = true;');
function rotate() {
  const codes = generateCodes();
  put('codes', codes.map(digest));
  sessions.clear();
  return codes;
}

createServer(async (req,res) => {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; connect-src 'self'; frame-ancestors 'none'; form-action 'none'");
  function send(status, body, type='text/plain'){
    res.writeHead(status, {'Content-Type':type+'; charset=utf-8'});
    res.end(body);
  }
  const json = data => send(200,JSON.stringify(data),'application/json');
  try {
    if (req.method==='GET' && req.url==='/public') {
      res.setHeader('Access-Control-Allow-Origin','*');
      return json(read('published') || {});
    }
    if(req.method==='GET' && req.url==='/') return send(200,page,'text/html');
    if(req.method!=='POST' || req.headers.origin!==origin) return send(403,'Denied');
    const auth = req.headers.authorization || '';
    if(!auth.startsWith('Bearer ')) return send(403,'Denied');
    const key = auth.slice(7);
    for(const [id,expiry] of sessions) if(expiry<=Date.now()) sessions.delete(id);
    if(req.url==='/login'){
      const hash = digest(key);
      const remaining = read('codes');
      const index = remaining.indexOf(hash);
      let codes;
      if(index>=0){
        remaining.splice(index,1);
        if(remaining.length) put('codes',remaining);
        else codes=rotate();
      } else if(!timingSafeEqual(Buffer.from(hash),Buffer.from(digest(password)))) return send(403,'Invalid or used code');
      const session=randomBytes(32).toString('hex');
      sessions.set(session,Date.now()+900000);
      return json({session,codes,remaining:read('codes').length});
    }
    if(!sessions.has(key)) return send(403,'Unlock again');
    if(req.url==='/logout'){ sessions.delete(key); return send(200,'Locked'); }
    if(req.url==='/rotate'){
      const expiry=sessions.get(key);
      const codes=rotate();
      sessions.set(key,expiry);
      return json({codes,remaining:10});
    }
    if(req.url==='/read') return json({...content,...read('published'),photo:undefined});
    const section=req.url.slice(1);
    if(!Object.hasOwn(content,section) && section!=='photo') return send(404,'Unknown section');
    const chunks=[];
    let length=0;
    for await (const chunk of req){
      length+=chunk.length;
      if(length>1500000) return send(413,'Too large');
      chunks.push(chunk);
    }
    if(!sessions.has(key) || sessions.get(key)<=Date.now()) return send(403,'Unlock again');
    const bytes=Buffer.concat(chunks);
    let value;
    if(section==='photo'){
      if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a') return send(400,'Expected PNG');
      value='data:image/png;base64,'+bytes.toString('base64');
    } else {
      value=JSON.parse(bytes);
      if(!value || typeof value!=='object' || Array.isArray(value)!==Array.isArray(content[section]) ||
          (Array.isArray(value) && value.some(item=>!item?.id))) return send(400,'Invalid data');
    }
    put('published',{...read('published'),[section]:value});
    send(200,'Published. Refresh the Hub to see changes.');
  }catch{send(400,'Request failed');}
}).listen(Number(process.env.PORT || 4357));
