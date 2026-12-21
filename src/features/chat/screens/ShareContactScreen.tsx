import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { FormScreen, TextField } from '@/components/form';

import { validateContactDraft } from '../logic/drafts';
import { useMessages } from '../state/MessagesContext';

export function ShareContactScreen() {
  const { replyToId } = useLocalSearchParams<{ replyToId?: string }>();
  const { sendContact } = useMessages();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const draft = { name, phone };
  const validation = validateContactDraft(draft);

  const handleSubmit = () => {
    if (sendContact(draft, replyToId)) router.back();
  };

  return (
    <FormScreen
      title="Share contact"
      canSubmit={validation.ok}
      hint={validation.ok ? undefined : validation.error}
      onSubmit={handleSubmit}
      onCancel={() => router.back()}>
      <TextField
        label="Name"
        placeholder="e.g. Trail shuttle"
        value={name}
        onChangeText={setName}
        textContentType="name"
        autoComplete="name"
        maxLength={60}
        autoFocus
      />
      <TextField
        label="Phone number"
        placeholder="+1 555 010 2030"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        autoComplete="tel"
        maxLength={20}
      />
    </FormScreen>
  );
}
