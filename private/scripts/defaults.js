import { createServer as createVite } from 'vite';
const vite = await createVite({ cacheDir: 'node_modules/.vite-owner', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false } });
export const content = {};
for (const [section, file, key] of [
  ['Profile','profile','profileConfig'], ['Projects','projects','initialProjects'],
  ['Accounts','social','socialAccounts'], ['Pages','site','siteContent'],
  ['Certificates','credentials','certificateRecords'], ['Messages','welcome','welcomeMessages'],
  ['Resources','techhub','curatedBookmarks'],
]) {
  content[section] = (await vite.ssrLoadModule('/src/data/' + file + '.js'))[key];
}
await vite.close();
