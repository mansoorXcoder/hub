import { el } from '../scripts/utils.js';
export const statuses = ['Planned','In Progress','Completed','On Hold','Coming Soon'];
export function status(value) {
  return statuses.includes(value) ? el('span', { class:'status', 'data-status':value }, value) : null;
}
