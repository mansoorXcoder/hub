/**
 * Personal Digital Hub - Profile Configuration System
 *
 * You can edit your profile details here repeatedly.
 * If any field is left empty, undefined, or missing, the system
 * automatically falls back to clean, robust default values.
 */

// 1. Default Profile Fallback Specification
export const DEFAULT_PROFILE = {
  name: "Pathan Mansoor Ali Khan",
  shortName: "Mansoor",
  handle: "@mansoorXcoder",
  tagline: "AI & DS Student | Future Full Stack Developer | Tech Explorer",
  role: "B.Tech Student (AI & Data Science)",
  institution: "Usha Rama College of Engineering and Technology",
  year: "2022 - 2026 (2nd Year)",
  location: "India",
  avatar: "https://avatars.githubusercontent.com/u/144983363?v=4",
  avatarFallbackText: "MK",
  status: {
    state: "active",
    label: "Active & Building",
    indicatorColor: "#10b981",
  },
  about: "Second-year B.Tech (AI & DS) student at Usha Rama College of Engineering and Technology. Passionate about Web Development, Machine Learning, and clean software architecture.",
  aboutWireframe: "Software engineer & developer. Exploring clean architectures, machine learning models, and minimal blueprint user interfaces.",
  socialIntro: "Connect with me across professional networks, coding platforms, and direct communication channels.",
  email: "mansoor786p.edu@gmail.com",
  studyDetails: [
    {
      id: 'degree',
      title: 'Detail 1: AI & DS',
      badge: '2022-26',
      subtitle: 'B.Tech Degree',
      description: 'Usha Rama College of Engineering and Technology • Core algorithms & systems.'
    },
    {
      id: 'pe-lab',
      title: 'Detail 2: PE Lab',
      badge: 'Live Tool',
      subtitle: 'Prompt Engineering Lab',
      description: 'Interactive AI prompt testing platform & experimentation (lab-8xa.pages.dev).'
    },
    {
      id: 'tech-core',
      title: 'Detail 3: Tech Core',
      badge: 'Active',
      subtitle: 'Languages & Frameworks',
      description: 'Python, JavaScript, React, Java, C, and Machine Learning fundamentals.'
    }
  ]
};

// 2. Active User Profile (Edit this section freely!)
// If you leave any property empty ("" or null), the system falls back to DEFAULT_PROFILE.
export const userCustomProfile = {
  name: "Pathan Mansoor Ali Khan",
  shortName: "Mansoor",
  handle: "@mansoorXcoder",
  tagline: "AI & DS Student | Future Full Stack Developer | Tech Explorer",
  role: "B.Tech Student (AI & Data Science)",
  institution: "Usha Rama College of Engineering and Technology",
  year: "2022 - 2026 (2nd Year)",
  location: "India",
  avatar: "https://avatars.githubusercontent.com/u/144983363?v=4",
  avatarFallbackText: "MK",
  status: {
    state: "active",
    label: "Active & Building",
    indicatorColor: "#10b981",
  },
  about: "2nd-year B.Tech (AI & DS) student at Usha Rama College of Engineering and Technology. Passionate about Web Development, Machine Learning, NLP, and Full Stack Development.",
  aboutWireframe: "2nd-year B.Tech (AI & DS) student at Usha Rama College of Engineering and Technology. Passionate about Web Development, Machine Learning, and clean architectures.",
  socialIntro: "Connect with Pathan Mansoor Ali Khan across professional networks, coding platforms, and direct messaging channels.",
  email: "mansoor786p.edu@gmail.com",
  rotatingBios: [
    "Silent moves. Heavy goals. 💭🔥",
    "Built different. Think deeper. Move smarter.",
    "Calm face. Dangerous mindset. No noise. Just results. 🚀",
    "Improving 1% daily. 📈 Self-made in progress.",
    "Work in silence. Shine later. Discipline > Motivation.",
    "Loyal. Focused. Unstoppable.",
    "Simple outside. Storm inside. 🌪️",
    "Not perfect. Just consistent."
  ],
  studyDetails: [
    {
      id: 'degree',
      title: 'Detail 1: AI & DS',
      badge: '2022-26',
      subtitle: 'B.Tech Degree',
      description: 'Usha Rama College of Engineering and Technology • Core algorithms & systems.'
    },
    {
      id: 'pe-lab',
      title: 'Detail 2: PE Lab',
      badge: 'Live Tool',
      subtitle: 'Prompt Engineering Lab',
      description: 'Experiment, learn, and master creating powerful AI prompts (lab-8xa.pages.dev).'
    },
    {
      id: 'tech-core',
      title: 'Detail 3: Tech Core',
      badge: 'Active',
      subtitle: 'Languages & Frameworks',
      description: 'Python, JavaScript, React, Java, C, and Machine Learning fundamentals.'
    }
  ]
};

// 3. Robust Resolver Function that guarantees valid values
export function getResolvedProfile(custom = userCustomProfile) {
  const profile = custom || {};
  return {
    name: profile.name?.trim() || DEFAULT_PROFILE.name,
    shortName: profile.shortName?.trim() || DEFAULT_PROFILE.shortName,
    handle: profile.handle?.trim() || DEFAULT_PROFILE.handle,
    tagline: profile.tagline?.trim() || DEFAULT_PROFILE.tagline,
    role: profile.role?.trim() || DEFAULT_PROFILE.role,
    institution: profile.institution?.trim() || DEFAULT_PROFILE.institution,
    year: profile.year?.trim() || DEFAULT_PROFILE.year,
    location: profile.location?.trim() || DEFAULT_PROFILE.location,
    avatar: profile.avatar?.trim() || DEFAULT_PROFILE.avatar,
    avatarFallbackText: profile.avatarFallbackText?.trim() || DEFAULT_PROFILE.avatarFallbackText,
    status: profile.status || DEFAULT_PROFILE.status,
    about: profile.about?.trim() || DEFAULT_PROFILE.about,
    aboutWireframe: profile.aboutWireframe?.trim() || DEFAULT_PROFILE.aboutWireframe,
    socialIntro: profile.socialIntro?.trim() || DEFAULT_PROFILE.socialIntro,
    email: profile.email?.trim() || DEFAULT_PROFILE.email,
    rotatingBios: (profile.rotatingBios && profile.rotatingBios.length > 0)
      ? profile.rotatingBios
      : DEFAULT_PROFILE.studyDetails.map(d => d.description),
    studyDetails: (profile.studyDetails && profile.studyDetails.length > 0)
      ? profile.studyDetails
      : DEFAULT_PROFILE.studyDetails
  };
}

// Export default resolved instance for backwards-compatible imports
export const profileConfig = getResolvedProfile(userCustomProfile);
