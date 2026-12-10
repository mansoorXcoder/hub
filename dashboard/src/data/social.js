/**
 * Personal Digital Hub - Social & Connected Accounts Configuration
 *
 * Verified Real Data Only:
 * - Purged dummy URLs, stock follower counts, and fake handles.
 * - Kept active verified accounts from original repo.
 * - Inactive or unverified handles are marked explicitly.
 */

export const socialCategories = [
  { id: 'all', label: 'All Accounts', description: 'Complete roster of verified digital profiles' },
  { id: 'social', label: 'Social & Networking', description: 'Professional and personal social platforms' },
  { id: 'developer', label: 'Developer & Code', description: 'Code repositories and algorithmic challenges' },
  { id: 'learning', label: 'Learning & Algorithms', description: 'Problem-solving and technical practice' },
  { id: 'gaming', label: 'Gaming Profiles', description: 'Player UID and gaming handles' }
];

export const socialAccounts = [
  {
    id: 'linkedin',
    platform: 'LinkedIn Network',
    username: 'Pathan Mansoor Ali Khan',
    profileUrl: 'https://linkedin.com/in/pathan-mansur-953498372/',
    category: 'social',
    icon: 'linkedin',
    subtext: 'linkedin.com/in/pathan-mansur-953498372/ • Professional profile',
    description: 'Professional updates, engineering network, and academic milestones',
    displayOrder: 1,
    active: true,
    badge: 'Professional',
    copyValue: 'https://linkedin.com/in/pathan-mansur-953498372/'
  },
  {
    id: 'github',
    platform: 'GitHub Profile',
    username: 'mansoorXcoder',
    profileUrl: 'https://github.com/mansoorXcoder',
    category: 'developer',
    icon: 'github',
    subtext: 'github.com/mansoorXcoder • Verified developer account',
    description: 'Open-source projects, web dev repositories, and experiments',
    displayOrder: 2,
    active: true,
    badge: 'Verified Code',
    copyValue: 'mansoorXcoder'
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    username: '@mr_mansur_ak_143_._',
    profileUrl: 'https://instagram.com/mr_mansur_ak_143_._',
    category: 'social',
    icon: 'instagram',
    subtext: '@mr_mansur_ak_143_._ • Visual highlights & moments',
    description: 'Personal lifestyle, campus moments, and design stories',
    displayOrder: 3,
    active: true,
    badge: 'Personal',
    copyValue: '@mr_mansur_ak_143_._'
  },
  {
    id: 'snapchat',
    platform: 'Snapchat',
    username: 'mansur_pak14344',
    profileUrl: 'https://www.snapchat.com/add/mansur_pak14344',
    category: 'social',
    icon: 'snapchat',
    subtext: 'mansur_pak14344 • Casual connections',
    description: 'Quick snaps, day-to-day streaks, and direct messaging',
    displayOrder: 4,
    active: true,
    badge: 'Social',
    copyValue: 'mansur_pak14344'
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    username: 'mansoorXcoder',
    profileUrl: 'https://leetcode.com/u/mansoorXcoder',
    category: 'learning',
    icon: 'code',
    subtext: 'leetcode.com/u/mansoorXcoder • Algorithmic practice',
    description: 'Data structures, algorithm challenges, and problem solving',
    displayOrder: 5,
    active: true,
    badge: 'Algorithms',
    copyValue: 'mansoorXcoder'
  },
  {
    id: 'email',
    platform: 'Email Address',
    username: 'mansoor786p.edu@gmail.com',
    profileUrl: 'mailto:mansoor786p.edu@gmail.com',
    category: 'social',
    icon: 'mail',
    subtext: 'mansoor786p.edu@gmail.com • Direct communication',
    description: 'Direct email inquiries for collaborations and projects',
    displayOrder: 6,
    active: true,
    badge: 'Contact',
    copyValue: 'mansoor786p.edu@gmail.com'
  },
  {
    id: 'freefire',
    platform: 'Free Fire MAX',
    username: 'ID: 2249085919',
    profileUrl: 'https://ff.garena.com/',
    category: 'gaming',
    icon: 'gamepad',
    subtext: 'Player UID: 2249085919 • Squad tactics',
    description: 'Battle royale squad tactics and rank pushes',
    displayOrder: 7,
    active: true,
    badge: 'Player UID',
    copyValue: '2249085919'
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    username: 'mansoorXcoder',
    profileUrl: 'https://www.hackerrank.com/mansoorXcoder',
    category: 'learning',
    icon: 'code',
    subtext: 'Pending profile confirmation',
    description: 'Certifications and language challenges',
    displayOrder: 8,
    active: false,
    badge: 'Pending',
    copyValue: 'mansoorXcoder'
  },
  {
    id: 'twitter',
    platform: 'X (Twitter)',
    username: '@ManssorX',
    profileUrl: 'https://twitter.com/ManssorX',
    category: 'social',
    icon: 'twitter',
    subtext: '@ManssorX • Pending verification',
    description: 'Tech thoughts and updates',
    displayOrder: 9,
    active: false,
    badge: 'Pending',
    copyValue: '@ManssorX'
  },
  {
    id: 'reddit',
    platform: 'Reddit',
    username: 'u/mansoor-dev',
    profileUrl: 'https://reddit.com/u/mansoor-dev',
    category: 'social',
    icon: 'messageSquare',
    subtext: 'u/mansoor-dev • Inactive',
    description: 'Discussion in developer subreddits',
    displayOrder: 10,
    active: false,
    badge: 'Inactive',
    copyValue: 'u/mansoor-dev'
  },
  {
    id: 'telegram',
    platform: 'Telegram',
    username: '@mansoor_tm',
    profileUrl: 'https://t.me/mansoor_tm',
    category: 'social',
    icon: 'send',
    subtext: '@mansoor_tm • Inactive',
    description: 'Direct messaging channel',
    displayOrder: 11,
    active: false,
    badge: 'Inactive',
    copyValue: '@mansoor_tm'
  }
];

export function getActiveSocials() {
  return socialAccounts
    .filter((acc) => acc.active)
    .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));
}

export function getVerifiedHandlesMarquee() {
  return [
    { label: '⚡ @mansoorXcoder', channel: 'GitHub' },
    { label: '🌐 Pathan Mansoor Ali Khan', channel: 'LinkedIn' },
    { label: '📸 @mr_mansur_ak_143_._', channel: 'Instagram' },
    { label: '👻 mansur_pak14344', channel: 'Snapchat' },
    { label: '✉️ mansoor786p.edu@gmail.com', channel: 'Email' },
    { label: '🎮 UID: 2249085919', channel: 'Free Fire MAX' },
    { label: '⚡ @mansoorXcoder', channel: 'LeetCode' }
  ];
}
