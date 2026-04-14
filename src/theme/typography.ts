import { TextStyle } from 'react-native';

export const FontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export type FontVariant =
  | 'displayLarge'
  | 'displayMedium'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'subheading'
  | 'bodyLarge'
  | 'body'
  | 'bodySmall'
  | 'label'
  | 'labelSmall'
  | 'caption';

export const Typography: Record<FontVariant, TextStyle> = {
  displayLarge: {
    fontFamily: FontFamily.bold,
    fontSize: 34,
    lineHeight: 41,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontFamily: FontFamily.bold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.3,
  },
  heading1: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    lineHeight: 29,
    letterSpacing: -0.2,
  },
  heading2: {
    fontFamily: FontFamily.bold,
    fontSize: 20,
    lineHeight: 24,
  },
  heading3: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    lineHeight: 22,
  },
  subheading: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  bodyLarge: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  labelSmall: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 0.2,
  },
};
