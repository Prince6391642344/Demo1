// responsive.js
import { useWindowDimensions, Platform } from 'react-native';

// Custom hook for dynamic screen dimensions
export const useDim = () => {
  const { width, height } = useWindowDimensions();
  return { width, height };
};

// Base design dimensions
const baseWidth = 375;
const baseHeight = 812;

// Responsive width / height
export const rw = (size, width = useWindowDimensions().width) => (width / baseWidth) * size;
export const rh = (size, height = useWindowDimensions().height) => (height / baseHeight) * size;

// Responsive font
export const rf = {
  moderate: (size, factor = 0.3) => size + ((useWindowDimensions().width / baseWidth) * size - size) * factor,
  scale: (size) => (useWindowDimensions().width / baseWidth) * size,
  vertical: (size) => (useWindowDimensions().height / baseHeight) * size,
};

// Percentage helpers
export const wp = (percentage, width = useWindowDimensions().width) => (width * percentage) / 100;
export const hp = (percentage, height = useWindowDimensions().height) => (height * percentage) / 100;

// Aspect ratio
export const ar = (widthVal, heightVal) => ({ aspectRatio: widthVal / heightVal });

// Flexbox shortcuts
export const flex = {
  row: { flexDirection: 'row' },
  col: { flexDirection: 'column' },
  rowRev: { flexDirection: 'row-reverse' },
  colRev: { flexDirection: 'column-reverse' },
  jcCenter: { justifyContent: 'center' },
  jcStart: { justifyContent: 'flex-start' },
  jcEnd: { justifyContent: 'flex-end' },
  jcBetween: { justifyContent: 'space-between' },
  jcAround: { justifyContent: 'space-around' },
  aiCenter: { alignItems: 'center' },
  aiStart: { alignItems: 'flex-start' },
  aiEnd: { alignItems: 'flex-end' },
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  flex3: { flex: 3 },
  wrap: { flexWrap: 'wrap' },
  noWrap: { flexWrap: 'nowrap' },
};

// Platform helpers
export const plat = {
  ios: Platform.OS === 'ios',
  android: Platform.OS === 'android',
  web: Platform.OS === 'web',
  font: {
    regular: Platform.OS === 'ios' ? 'System' : 'Roboto',
    bold: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
    light: Platform.OS === 'ios' ? 'System' : 'Roboto-Light',
  },
};

// Screen dimensions
export const screen = {
  width: useWindowDimensions().width,
  height: useWindowDimensions().height,
  full: { width: useWindowDimensions().width, height: useWindowDimensions().height },
};

// Font size presets
export const fs = {
  xs: rf.moderate(10),
  sm: rf.moderate(12),
  base: rf.moderate(14),
  lg: rf.moderate(16),
  xl: rf.moderate(18),
  xl2: rf.moderate(20),
  xl3: rf.moderate(24),
  xl4: rf.moderate(30),
  xl5: rf.moderate(36),
  jumbo: rf.moderate(48),
};

// Container helper
export const container = (padding = rw(20)) => ({
  flex: 1,
  paddingHorizontal: padding,
});

// Export everything
export default {
  rw, rh, rf, wp, hp, ar, flex, plat, screen, fs, container, useDim,
};
