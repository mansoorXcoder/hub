import { owner } from './owner.js';
/**
 * Personal Digital Hub - Profile Pictures (Display Pictures) Registry
 *
 * All available profile pictures are listed here.
 * - `id`       : Unique identifier for each DP entry.
 * - `label`    : Friendly name shown in the gallery.
 * - `url`      : Direct image URL (GitHub avatar, CDN, or local path like '/dp1.jpg').
 * - `source`   : Where the image comes from (for reference).
 * - `active`   : Set to true to mark this as the currently displayed avatar.
 *                Only the FIRST entry with active: true will be used.
 *
 * HOW TO CHANGE YOUR PROFILE PICTURE:
 *   1. Set `active: false` on the current active entry.
 *   2. Set `active: true` on the entry you want displayed.
 *   3. Or add a new entry below and set it as active.
 *
 * HOW TO ADD A NEW PICTURE:
 *   Add a new object at the bottom of the array following the same shape.
 */

import portrait from '../../../assets/dp/mansoor.png';

export const profilePictures = [
  { id: 'local', label: 'Local portrait', url: portrait, active: true },
  {
    id: 'github-primary',
    label: 'GitHub Avatar (Primary)',
    url: 'https://avatars.githubusercontent.com/u/144983363?v=4',
    source: 'GitHub',
    active: false,
  },
  {
    id: 'github-size-200',
    label: 'GitHub Avatar (200px)',
    url: 'https://avatars.githubusercontent.com/u/144983363?s=200&v=4',
    source: 'GitHub',
    active: false,
  },
  {
    id: 'github-size-400',
    label: 'GitHub Avatar (400px)',
    url: 'https://avatars.githubusercontent.com/u/144983363?s=400&v=4',
    source: 'GitHub',
    active: false,
  },
  // ─── Add more entries below ───────────────────────────────────────────────
  // {
  //   id: 'custom-1',
  //   label: 'My Photo 1',
  //   url: 'https://example.com/my-photo.jpg',   // or '/images/photo.jpg'
  //   source: 'Custom Upload',
  //   active: false,
  // },
];

/**
 * Returns the URL of the currently active profile picture.
 * Falls back to the first entry, then to an empty string.
 */
export function getActiveAvatarUrl() {
  const active = profilePictures.find((dp) => dp.active);
  return owner.photo || active?.url || profilePictures[0]?.url || '';
}
