import { StyleSheet, View } from 'react-native';

import { avatarColors, colors } from '@/theme';

import { getMember } from '../../data/seed';
import type { MemberId } from '../../types';

const MAX_DOTS = 5;
const DOT_SIZE = 10;
/** From this many dots on, they overlap so the row keeps room for the option's label. */
const STACK_FROM = 4;

/** A coloured dot per voter (avatar colours), so you can see who picked what. */
export function VoterDots({ voterIds }: { voterIds: MemberId[] }) {
  const visible = voterIds.slice(0, MAX_DOTS);
  if (visible.length === 0) return null;
  const isStacked = visible.length >= STACK_FROM;

  return (
    <View style={styles.row} accessible={false}>
      {visible.map((id, index) => {
        const member = getMember(id);
        return (
          <View
            key={id}
            style={[
              styles.dot,
              index > 0 && (isStacked ? styles.stacked : styles.spaced),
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
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
  spaced: {
    marginLeft: 3,
  },
  stacked: {
    marginLeft: -4,
  },
});
