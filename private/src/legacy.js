import { canonicalLocation } from './config/routes.js';

const base = import.meta.env.BASE_URL.slice(0, -1);
const { pathname, search, hash } = location;
const target = canonicalLocation({ pathname: pathname.slice(base.length), search, hash });
if (target) location.replace(base + target);
