import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

import { colors } from '@/theme';

const WIDTH = 170;
const HEIGHT = 118;

/**
 * Stylised trail map drawn in code: bundled with the app, works offline,
 * and scales crisply on any screen density. Not a real map.
 */
export function RouteIllustration({ width = WIDTH }: { width?: number }) {
  return (
    <Svg width={width} height={(width / WIDTH) * HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <Rect width={WIDTH} height={HEIGHT} fill={colors.mapLand} />

      {/* Ridge band across the top */}
      <Path
        d="M0 30 C 40 22, 80 34, 120 26 S 160 20, 170 24 L 170 36 C 140 34, 110 42, 70 38 S 20 38, 0 42 Z"
        fill={colors.mapRidge}
      />
      {/* Rolling hills in the foreground */}
      <Path d="M0 88 C 30 70, 60 66, 95 78 S 150 62, 170 56 L 170 118 L 0 118 Z" fill={colors.mapHill} />

      {/* Trail from the trailhead (bottom-left) to the summit (top-right) */}
      <Path
        d="M 22 100 C 45 92, 62 78, 88 70 S 122 52, 140 40"
        stroke={colors.mapTrail}
        strokeWidth={2.5}
        strokeDasharray="4 4"
        strokeLinecap="round"
        fill="none"
      />
      <Circle cx={22} cy={100} r={6} fill={colors.mapStart} />
      <Polygon points="140,30 148,43 132,43" fill={colors.mapPeak} />
    </Svg>
  );
}
