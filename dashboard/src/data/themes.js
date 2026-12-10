/**
 * Dynamic Multi-Theme System Configuration
 *
 * Palettes each support dark and light modes:
 * 1. Deep Forest:   #051F20, #0B2B26, #163832, #235347, #8EB69B, #DAF1DE
 * 2. Groza Storm:   #12141F, #232739, #383E5C, #4F5580, #7B81A8, #AFB4CE, #E4E6F0
 * 3. Midnight Slate: #06141B, #11212D, #253745, #4A5C6A, #9BA8AB, #CCD0CF
 * 4. Midnight Blue:  #00002A, #1A3F75, #4E6A9C, #4EA4CC
 */

export const THEME_PALETTES = {
  'sakura-sky': {
    id: 'sakura-sky',
    name: 'Sakura Sky',
    tagline: 'Sky blue and teal',
    swatches: ['#edf7fc', '#ffffff', '#79d9ef', '#009d98', '#142747'],
    tokens: {
      light: {
        bg: '#edf7fc', card: '#ffffff', surface: '#e6f4fa',
        surfaceHover: '#d7edf6', border: '#d3e6ef',
        borderDashed: 'rgba(14, 103, 117, 0.25)', accent: '#006f73',
        accentSoft: 'rgba(0, 157, 152, 0.14)', textPrimary: '#142747',
        textSecondary: '#435a72', textMuted: '#556e85',
        gridLine: 'rgba(14, 103, 117, 0.08)', auraGlow: 'rgba(121, 217, 239, 0.35)',
      },
      dark: {
        bg: '#0c1b2b', card: '#14273b', surface: '#1b334a',
        surfaceHover: '#224258', border: '#304b64',
        borderDashed: 'rgba(121, 217, 239, 0.26)', accent: '#79d9ef',
        accentSoft: 'rgba(121, 217, 239, 0.15)', textPrimary: '#ebf6fb',
        textSecondary: '#bdd0df', textMuted: '#a0b7c8',
        gridLine: 'rgba(121, 217, 239, 0.07)', auraGlow: 'rgba(121, 217, 239, 0.24)',
      },
    },
  },

  'deep-forest': {
    id: 'deep-forest',
    name: 'Deep Forest',
    tagline: 'Lush Emerald & Forest Depths',
    swatches: ['#051F20', '#0B2B26', '#163832', '#235347', '#8EB69B', '#DAF1DE'],
    tokens: {
      dark: {
        bg: '#051F20',
        card: '#0B2B26',
        surface: '#163832',
        surfaceHover: '#235347',
        border: '#235347',
        borderDashed: 'rgba(142, 182, 155, 0.35)',
        accent: '#8EB69B',
        accentSoft: 'rgba(142, 182, 155, 0.15)',
        textPrimary: '#DAF1DE',
        textSecondary: '#8EB69B',
        textMuted: 'rgba(218, 241, 222, 0.65)',
        gridLine: 'rgba(142, 182, 155, 0.08)',
        auraGlow: 'rgba(142, 182, 155, 0.22)',
      },
      light: {
        bg: '#F1F7F3',
        card: '#FFFFFF',
        surface: '#DAF1DE',
        surfaceHover: '#C6E8CD',
        border: '#8EB69B',
        borderDashed: 'rgba(35, 83, 71, 0.35)',
        accent: '#235347',
        accentSoft: 'rgba(35, 83, 71, 0.12)',
        textPrimary: '#051F20',
        textSecondary: '#163832',
        textMuted: '#235347',
        gridLine: 'rgba(35, 83, 71, 0.07)',
        auraGlow: 'rgba(142, 182, 155, 0.35)',
      }
    }
  },

  'groza-storm': {
    id: 'groza-storm',
    name: 'Groza Storm',
    tagline: 'Atmospheric Violet-Indigo Tempest',
    swatches: ['#12141F', '#232739', '#383E5C', '#4F5580', '#7B81A8', '#AFB4CE', '#E4E6F0'],
    tokens: {
      dark: {
        bg: '#12141F',
        card: '#232739',
        surface: '#383E5C',
        surfaceHover: '#4F5580',
        border: '#4F5580',
        borderDashed: 'rgba(175, 180, 206, 0.35)',
        accent: '#AFB4CE',
        accentSoft: 'rgba(123, 129, 168, 0.2)',
        textPrimary: '#E4E6F0',
        textSecondary: '#AFB4CE',
        textMuted: 'rgba(228, 230, 240, 0.65)',
        gridLine: 'rgba(175, 180, 206, 0.08)',
        auraGlow: 'rgba(123, 129, 168, 0.25)',
      },
      light: {
        bg: '#F3F4F9',
        card: '#FFFFFF',
        surface: '#E4E6F0',
        surfaceHover: '#D3D7E8',
        border: '#7B81A8',
        borderDashed: 'rgba(79, 85, 128, 0.35)',
        accent: '#383E5C',
        accentSoft: 'rgba(79, 85, 128, 0.12)',
        textPrimary: '#12141F',
        textSecondary: '#383E5C',
        textMuted: '#4F5580',
        gridLine: 'rgba(79, 85, 128, 0.07)',
        auraGlow: 'rgba(123, 129, 168, 0.3)',
      }
    }
  },

  'midnight-slate': {
    id: 'midnight-slate',
    name: 'Midnight Slate',
    tagline: 'Minimalist Monolithic Graphite',
    swatches: ['#06141B', '#11212D', '#253745', '#4A5C6A', '#9BA8AB', '#CCD0CF'],
    tokens: {
      dark: {
        bg: '#06141B',
        card: '#11212D',
        surface: '#253745',
        surfaceHover: '#4A5C6A',
        border: '#4A5C6A',
        borderDashed: 'rgba(155, 168, 171, 0.35)',
        accent: '#9BA8AB',
        accentSoft: 'rgba(155, 168, 171, 0.18)',
        textPrimary: '#CCD0CF',
        textSecondary: '#9BA8AB',
        textMuted: 'rgba(204, 208, 207, 0.65)',
        gridLine: 'rgba(155, 168, 171, 0.08)',
        auraGlow: 'rgba(155, 168, 171, 0.22)',
      },
      light: {
        bg: '#F3F5F5',
        card: '#FFFFFF',
        surface: '#CCD0CF',
        surfaceHover: '#B8C0C0',
        border: '#9BA8AB',
        borderDashed: 'rgba(74, 92, 106, 0.35)',
        accent: '#253745',
        accentSoft: 'rgba(74, 92, 106, 0.12)',
        textPrimary: '#06141B',
        textSecondary: '#253745',
        textMuted: '#4A5C6A',
        gridLine: 'rgba(74, 92, 106, 0.07)',
        auraGlow: 'rgba(155, 168, 171, 0.3)',
      }
    }
  },

  'midnight-blue': {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    tagline: 'Deep Ocean & Electric Azure',
    swatches: ['#00002A', '#1A3F75', '#4E6A9C', '#4EA4CC'],
    tokens: {
      dark: {
        bg: '#00002A',
        card: '#081236',
        surface: '#1A3F75',
        surfaceHover: '#254E8E',
        border: '#4E6A9C',
        borderDashed: 'rgba(78, 164, 204, 0.35)',
        accent: '#4EA4CC',
        accentSoft: 'rgba(78, 164, 204, 0.2)',
        textPrimary: '#FFFFFF',
        textSecondary: '#4EA4CC',
        textMuted: 'rgba(215, 235, 248, 0.7)',
        gridLine: 'rgba(78, 164, 204, 0.1)',
        auraGlow: 'rgba(78, 164, 204, 0.28)',
      },
      light: {
        bg: '#F0F5FA',
        card: '#FFFFFF',
        surface: '#E1EDF7',
        surfaceHover: '#CFE2F2',
        border: '#4E6A9C',
        borderDashed: 'rgba(26, 63, 117, 0.35)',
        accent: '#1A3F75',
        accentSoft: 'rgba(26, 63, 117, 0.12)',
        textPrimary: '#00002A',
        textSecondary: '#1A3F75',
        textMuted: '#4E6A9C',
        gridLine: 'rgba(26, 63, 117, 0.07)',
        auraGlow: 'rgba(78, 164, 204, 0.32)',
      }
    }
  }
};

export const DEFAULT_PALETTE = 'sakura-sky';
export const DEFAULT_MODE = 'light';
