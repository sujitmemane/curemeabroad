import { StyleSheet, View } from 'react-native';

import { avatarColors, colors } from '@/theme';

import { getMember } from '../../data/seed';
import type { MemberId } from '../../types';

const MAX_DOTS = 5;
const DOT_SIZE = 10;

/** A coloured dot per voter (avatar colours), so you can see who picked what. */
export function VoterDots({ voterIds }: { voterIds: MemberId[] }) {
  const visible = voterIds.slice(0, MAX_DOTS);
  if (visible.length === 0) return null;

  return (
    <View style={styles.row} accessible={false}>
      {visible.map((id) => {
        const member = getMember(id);
        return (
          <View
            key={id}
            style={[
              styles.dot,
              { backgroundColor: member ? avatarColors[member.avatarColor] : colors.textTertiary },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 3,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});
