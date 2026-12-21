import Svg, { Path, Rect } from 'react-native-svg';

/** Drawn rather than an emoji, so it looks the same on every device. */
export function BootIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path d="M9 3h10v11c0 2 1.5 3 4 3.8 4 1.2 6 3 6 7.2H9z" fill="#A5673F" />
      <Rect x={8} y={2} width={12} height={4} rx={1.5} fill="#7A4526" />
      <Path d="M14 10h5M14 13.5h5.5M16 17l4.5-1.5" stroke="#F3D9A4" strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M8 25h21.5v2.5a1.5 1.5 0 0 1-1.5 1.5H9.5A1.5 1.5 0 0 1 8 27.5z" fill="#3B2A20" />
    </Svg>
  );
}
