import { Alert } from 'react-native';

import { GROUP, MEMBERS } from './data/seed';

export function showCallUnavailable() {
  Alert.alert(
    'Jonah picked up',
    "He answered before it rang. He's just breathing.\n\n(Calls are not part of this offline demo.)",
    [{ text: 'Hang up slowly' }],
  );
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
    `${MEMBERS.length} members\n${members}\n\nTip: tap the dots next to a message to reply or delete it.`,
    [
      { text: 'Reset demo data', style: 'destructive', onPress: () => confirmResetDemo(onReset) },
      { text: 'Close', style: 'cancel' },
    ],
  );
}

export function confirmDeleteMessage(onConfirm: () => void) {
  Alert.alert('Delete message?', "This can't be undone.", [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
}

export function confirmEndPoll(onConfirm: () => void) {
  Alert.alert('End poll?', 'Votes will be final and nobody can change them.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'End poll', style: 'destructive', onPress: onConfirm },
  ]);
}
