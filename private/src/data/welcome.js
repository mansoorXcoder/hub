import { owner } from './owner.js';
import station from "../../../assets/dp/station-portrait.webp";
import canal from "../assets/landscapes/canal.webp";
import dusk from '../../../assets/wallpapers/dusk.svg';
import wallpaper from '../../../assets/wallpapers/moonlit-garden.webp';
import mobileWallpaper from '../../../assets/wallpapers/moonlit-garden-mobile.webp';
import portrait from '../assets/illustrations/welcome-portrait.webp';
import coastalPortrait from '../assets/illustrations/coastal-portrait.webp';
import eveningPortrait from '../assets/illustrations/evening-portrait.webp';
import torii from '../assets/landscapes/torii.webp';
import railway from '../assets/landscapes/railway.webp';
import { routes } from '../config/routes';

// Additional repository media becomes selectable on the next build.
function presets(files) {
  return Object.entries(files).map(([path, src]) => {
    const name = path.split('/').pop();
    return { id: 'file-' + name, label: name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), src };
  });
}

export const welcomeImages = {
  video: presets(import.meta.glob('../../../assets/video_wallpapers/*.{mp4,webm}', {
    eager: true, import: 'default', query: '?url&no-inline',
  })),
  wallpaper: [
    { id: 'canal', label: 'Canal', src: canal },
    { id: 'moonlit-garden', label: 'Moonlit garden', src: wallpaper, mobileSrc: mobileWallpaper },
    { id: 'torii-sunset', label: 'Torii sunset', src: torii },
    { id: 'dusk', label: 'Dusk', src: dusk },
    { id: 'spring-railway', label: 'Spring railway', src: railway },
    ...presets(import.meta.glob(['../../../assets/wallpapers/*.{jpg,jpeg,png,webp}', '!../../../assets/wallpapers/moonlit-garden*.webp'], {
      eager: true, import: 'default', query: '?url&no-inline',
    })),
  ],
  portrait: [
    { id: 'station-portrait', label: 'Spring station', src: station, alt: 'Anime developer wearing headphones by a railway station' },
    { id: 'welcome-portrait', label: 'Blue door portrait', src: portrait, alt: 'An anime character looking back by a sunlit blue door' },
    { id: 'coastal-portrait', label: 'Coastal portrait', src: coastalPortrait, alt: 'An anime character overlooking a coastal town' },
    { id: 'evening-portrait', label: 'Evening portrait', src: eveningPortrait, alt: 'An anime character at a sunset overlook' },
    ...presets(import.meta.glob(['../../../assets/dp/*.{jpg,jpeg,png,webp}', '!../../../assets/dp/station-portrait.webp'], {
      eager: true, import: 'default', query: '?url&no-inline',
    })),
  ],
};

export const welcomeMessages = owner.Messages ?? [
  { id: 'welcome', title: 'Welcome', text: 'A small space that brings together my work, learning and interests.', icon: 'sparkles' },
  { id: 'about', title: 'About Me', text: 'Get to know my background, interests and learning journey.', icon: 'user', url: routes.about, action: 'About Me' },
  { id: 'projects', title: 'Projects', text: 'Explore the things I build and experiment with.', icon: 'projects', url: routes.projects, action: 'Browse Projects' },
  { id: 'portfolio', title: 'Portfolio', text: 'Discover my skills and the work that helped me develop them.', icon: 'portfolio', url: routes.showcase, action: 'View Portfolio' },
  { id: 'credentials', title: 'Credentials', text: 'Explore my achievements and professional documents.', icon: 'award', url: routes.credentials, action: 'View Credentials' },
  { id: 'connections', title: 'Digital Connections', text: 'Find my social, gaming and developer profiles.', icon: 'connections', url: routes.connections, action: 'Find Me Online' },
  { id: 'thanks', title: 'Thank You', text: 'Thank you for taking the time to visit my digital space.', icon: 'heart' },
];

export const welcomeContent = {
  signature: 'P. Mansoor Ali Khan',
};
