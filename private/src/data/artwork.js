import stationPortrait from '../assets/illustrations/station-portrait.webp';
import coastalPortrait from '../assets/illustrations/coastal-portrait.webp';
import eveningPortrait from '../assets/illustrations/evening-portrait.webp';
import connections from '../assets/illustrations/connections.jpg';
import torii from '../assets/landscapes/torii.webp';
import canal from '../assets/landscapes/canal.webp';
import railway from '../assets/landscapes/railway.webp';

export const fallbackArtwork = canal;

export const artwork = {
  'station-portrait': { src: stationPortrait, alt: 'Anime developer with teal headphones working at a spring railway station' },
  'coastal-portrait': { src: coastalPortrait, alt: 'Anime developer overlooking a coastal town under a blue sky' },
  'evening-portrait': { src: eveningPortrait, alt: 'Anime developer watching the sunset from a wooden overlook' },
  connections: { src: connections, alt: 'Blue-haired anime character against a city skyline with translucent desktop widgets' },
  torii: { src: torii, alt: 'Pink blossoms framing a lakeside torii at sunset' },
  canal: { src: canal, alt: 'Sunny canal through a Japanese town' },
  railway: { src: railway, alt: 'Spring railway crossing framed by cherry blossoms' },
};
