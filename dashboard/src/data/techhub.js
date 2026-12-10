/**
 * Personal Digital Hub - Tech Hub Configuration
 *
 * Edit this file to manage the Tech Hub page content independently:
 *   1. techStream1  — Left-scrolling ticker row (green tech names)
 *   2. techStream2  — Right-scrolling ticker row (secondary tech names)
 *   3. curatedBookmarks — The "# link block" curated resource links
 *
 * Duplicate entries in the stream arrays create a seamless infinite scroll loop.
 */

// 1. Tech Stream Row 1 (scrolls left, emerald colour)
//    Add or remove tech items freely. Keep duplicates for seamless loop.
export const techStream1 = [
  '▸ DOCKER CONTAINER',
  '▸ TAILWIND CSS',
  '▸ POSTGRESQL ENGINE',
  '▸ FASTAPI SERVER',
  '▸ PYTORCH MODELS',
  '▸ PYTHON 3.13',
  '▸ REACT 18',
  // Duplicate set for seamless scroll loop
  '▸ DOCKER CONTAINER',
  '▸ TAILWIND CSS',
  '▸ POSTGRESQL ENGINE',
  '▸ FASTAPI SERVER',
  '▸ PYTORCH MODELS',
  '▸ PYTHON 3.13',
  '▸ REACT 18',
];

// 2. Tech Stream Row 2 (scrolls right, secondary colour)
export const techStream2 = [
  '⚡ KAFKA EVENT STREAM',
  '⚡ REDIS CACHE',
  '⚡ RUST WASM RUNTIME',
  '⚡ NEXT.JS APPS',
  '⚡ MACHINE LEARNING',
  '⚡ NLP PIPELINES',
  // Duplicate set for seamless scroll loop
  '⚡ KAFKA EVENT STREAM',
  '⚡ REDIS CACHE',
  '⚡ RUST WASM RUNTIME',
  '⚡ NEXT.JS APPS',
  '⚡ MACHINE LEARNING',
  '⚡ NLP PIPELINES',
];

// 3. Curated Bookmarks (the "# link block { ... }" section)
//    Fields:
//      id          – Unique key (no spaces)
//      title       – Link title shown in bold
//      description – Short description below the title
//      url         – Where the link opens
export const curatedBookmarks = [
  {
    id: 'tailwind',
    title: 'Tailwind CSS Documentation',
    description: 'Utility-first CSS framework for rapid UI styling',
    url: 'https://tailwindcss.com',
  },
  {
    id: 'lucide',
    title: 'Lucide Minimal Vector Icons',
    description: 'Community-crafted open-source SVG icon library',
    url: 'https://lucide.dev',
  },
  {
    id: 'mdn',
    title: 'MDN Web Platform Reference',
    description: 'Authoritative documentation for JavaScript & Web APIs',
    url: 'https://developer.mozilla.org',
  },
  {
    id: 'github',
    title: 'GitHub Open-Source Repositories',
    description: 'Public repositories, commits and developer code',
    url: 'https://github.com/mansoorXcoder',
  },
  {
    id: 'python',
    title: 'Python Official Language Reference',
    description: 'Standard library, data science & async concurrency',
    url: 'https://docs.python.org/3/',
  },
];
