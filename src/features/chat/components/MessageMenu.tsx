import { Reply, Trash2 } from 'lucide-react-native';

import { BottomSheet, BottomSheetItem } from '@/components/ui';

import { CURRENT_USER_ID, getMember } from '../data/seed';
import { getMessagePreview } from '../logic/messages';
import type { Message } from '../types';

interface MessageMenuProps {
  message: Message;
  onReply: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export function MessageMenu({ message, onReply, onDelete, onClose }: MessageMenuProps) {
  const isOwn = message.senderId === CURRENT_USER_ID;
  const senderName = getMember(message.senderId)?.name ?? 'Unknown';

  return (
    <BottomSheet title={isOwn ? 'Your message' : `${senderName}'s message`} onClose={onClose}>
      <BottomSheetItem
        icon={Reply}
        title="Reply"
        description={getMessagePreview(message)}
        onPress={onReply}
      />
      {isOwn && (
        <BottomSheetItem
          icon={Trash2}
          title="Delete"
          description="Remove it from the chat"
          onPress={onDelete}
          destructive
        />
      )}
    </BottomSheet>
  );
}
