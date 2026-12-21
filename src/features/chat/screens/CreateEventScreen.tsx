import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { DateTimeField, FormScreen, TextField } from '@/components/form';

import { validateEventDraft } from '../logic/drafts';
import { useEvents } from '../state/EventsContext';

function defaultStart(): number {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(9, 0, 0, 0);
  return date.getTime();
}

export function CreateEventScreen() {
  const { replyToId } = useLocalSearchParams<{ replyToId?: string }>();
  const { sendEvent } = useEvents();
  const [title, setTitle] = useState('');
  const [startsAt, setStartsAt] = useState(defaultStart);
  const [location, setLocation] = useState('');

  const draft = { title, startsAt, location };
  const validation = validateEventDraft(draft);

  const handleSubmit = () => {
    if (sendEvent(draft, replyToId)) router.back();
  };

  return (
    <FormScreen
      title="New event"
      canSubmit={validation.ok}
      hint={validation.ok ? undefined : validation.error}
      onSubmit={handleSubmit}
      onCancel={() => router.back()}>
      <TextField
        label="Title"
        placeholder="e.g. Post-hike dinner"
        value={title}
        onChangeText={setTitle}
        maxLength={80}
        autoFocus
      />
      <DateTimeField label="Starts" value={startsAt} onChange={setStartsAt} minimumDate={new Date()} />
      <TextField
        label="Location (optional)"
        placeholder="e.g. Ridge Loop trailhead"
        value={location}
        onChangeText={setLocation}
        maxLength={80}
      />
    </FormScreen>
  );
}
