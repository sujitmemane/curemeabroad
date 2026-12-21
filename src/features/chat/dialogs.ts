import { Alert } from 'react-native';

import { GROUP, MEMBERS } from './data/seed';

/** Every native dialog the chat feature shows, kept in one place. */

export function showUnavailable(feature: 'call' | 'attachment' | 'navigation') {
  const copy = {
    call: ['Calls unavailable', 'Group calls are not part of this offline demo.'],
    attachment: ['Attachments unavailable', 'Sharing files is not part of this offline demo.'],
    navigation: [GROUP.name, 'This demo only has one conversation.'],
  } as const;
  const [title, message] = copy[feature];
  Alert.alert(title, message);
}

export function confirmResetDemo(onConfirm: () => void) {
  Alert.alert(
    'Reset demo data?',
    'Your messages, replies and poll votes will be removed and the original conversation restored.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: onConfirm },
    ],
  );
}

export function showGroupInfo(onReset: () => void) {
  const members = MEMBERS.map((member) => `• ${member.name}`).join('\n');
  Alert.alert(
    `${GROUP.name} ${GROUP.emoji}`,
    `${MEMBERS.length} members\n${members}\n\nTip: long-press any message to reply.`,
    [
      { text: 'Reset demo data', style: 'destructive', onPress: () => confirmResetDemo(onReset) },
      { text: 'Close', style: 'cancel' },
    ],
  );
}

export function confirmEndPoll(onConfirm: () => void) {
  Alert.alert('End poll?', 'Votes will be final and nobody can change them.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'End poll', style: 'destructive', onPress: onConfirm },
  ]);
}
