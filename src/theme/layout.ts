/** 4-point spacing scale. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const sizes = {
  avatar: 28,
  headerAvatar: 40,
  icon: 22,
  iconSm: 16,
  composerHeight: 44,
  /** Max share of screen width a message bubble may take. */
  bubbleMaxWidthRatio: 0.78,
} as const;
