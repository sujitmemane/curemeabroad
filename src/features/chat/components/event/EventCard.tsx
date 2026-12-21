import { MapPin } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';
import { formatMonthAbbrev, formatShortDate, formatTime } from '@/utils/date';

import type { EventSummary } from '../../logic/event';
import type { ChatEvent, RsvpResponse } from '../../types';
import { VoterDots } from '../poll/VoterDots';

interface EventCardProps {
  event: ChatEvent;
  summary: EventSummary;
  organiserName: string;
  onRsvp: (response: RsvpResponse) => void;
}

const RSVP_OPTIONS: { response: RsvpResponse; label: string }[] = [
  { response: 'going', label: 'Going' },
  { response: 'notGoing', label: "Can't go" },
];

/** An event with date, place and Going / Can't go responses. */
export function EventCard({ event, summary, organiserName, onRsvp }: EventCardProps) {
  const { goingIds, notGoingIds, myResponse, hasStarted } = summary;

  return (
    <View style={styles.container}>
      <Text style={typography.sender}>Event · {organiserName}</Text>

      <View style={styles.details}>
        <View style={styles.dateTile} accessible={false}>
          <Text style={styles.tileMonth}>{formatMonthAbbrev(event.startsAt)}</Text>
          <Text style={styles.tileDay}>{new Date(event.startsAt).getDate()}</Text>
        </View>
        <View style={styles.text}>
          <Text style={[typography.bodyStrong, styles.title]}>{event.title}</Text>
          <Text style={typography.caption}>
            {formatShortDate(event.startsAt)} · {formatTime(event.startsAt)}
          </Text>
          {event.location ? (
            <View style={styles.location}>
              <MapPin size={12} color={colors.textSecondary} strokeWidth={2.2} />
              <Text style={[typography.caption, styles.locationText]} numberOfLines={1}>
                {event.location}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {hasStarted ? (
        <Text style={typography.caption}>This event has started.</Text>
      ) : (
        <View style={styles.rsvpRow} accessibilityRole="radiogroup">
          {RSVP_OPTIONS.map(({ response, label }) => {
            const isSelected = myResponse === response;
            return (
              <Pressable
                key={response}
                onPress={() => onRsvp(response)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                style={({ pressed }) => [
                  styles.rsvpButton,
                  isSelected && styles.rsvpSelected,
                  pressed && styles.pressed,
                ]}>
                <Text style={[styles.rsvpText, isSelected && styles.rsvpTextSelected]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <View style={styles.footer}>
        <VoterDots voterIds={goingIds} />
        <Text style={typography.caption}>
          {goingIds.length} going
          {notGoingIds.length > 0 ? ` · ${notGoingIds.length} can't go` : ''}
        </Text>
      </View>
    </View>
  );
}

const TILE_SIZE = 48;

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  details: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  dateTile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileMonth: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: colors.accent,
  },
  tileDay: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  locationText: {
    flexShrink: 1,
  },
  rsvpRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rsvpButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  rsvpSelected: {
    backgroundColor: colors.accentSoft,
  },
  pressed: {
    opacity: 0.75,
  },
  rsvpText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rsvpTextSelected: {
    color: colors.accent,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
