import defaults from './owner.json' with { type: 'json' };
export const owner = { ...defaults, ...globalThis.__hubPublished };
