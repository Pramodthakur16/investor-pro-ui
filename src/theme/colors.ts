export const Colors = {
  // Backgrounds
  background: {
    primary: '#0A0A0A',
    card: '#141414',
    elevated: '#1C1C1C',
    input: '#1A1A1A',
    overlay: 'rgba(0,0,0,0.6)',
  },

  // Accent
  accent: {
    gold: '#F5C542',
    goldLight: '#FFD96A',
    goldDark: '#C9A227',
    goldMuted: 'rgba(245,197,66,0.15)',
  },

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#9B9B9B',
    tertiary: '#5C5C5C',
    inverse: '#0A0A0A',
    positive: '#4CAF50',
    negative: '#FF5252',
    warning: '#FFC107',
    gold: '#F5C542',
  },

  // Status badges
  badge: {
    activeBg: 'rgba(76,175,80,0.15)',
    activeText: '#4CAF50',
    dormantBg: 'rgba(255,82,82,0.15)',
    dormantText: '#FF5252',
    kycBg: 'rgba(255,193,7,0.15)',
    kycText: '#FFC107',
    verifiedBg: 'rgba(76,175,80,0.15)',
    verifiedText: '#4CAF50',
    lumpsumBg: 'rgba(245,197,66,0.15)',
    lumpsumText: '#F5C542',
    sipBg: 'rgba(33,150,243,0.15)',
    sipText: '#2196F3',
  },

  // Borders
  border: {
    subtle: '#2C2C2C',
    medium: '#3A3A3A',
    gold: 'rgba(245,197,66,0.4)',
  },

  // Gradients (used with expo-linear-gradient)
  gradient: {
    card: ['#1C1C1C', '#141414'] as const,
    gold: ['#F5C542', '#C9A227'] as const,
    goldSubtle: ['rgba(245,197,66,0.2)', 'rgba(245,197,66,0.05)'] as const,
    dark: ['#1A1A1A', '#0A0A0A'] as const,
    progress: ['#F5C542', '#C9A227'] as const,
  },

  // Misc
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;
