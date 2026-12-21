import {
  CalendarDays,
  ChartNoAxesColumn,
  Image as ImageIcon,
  UserRound,
  type LucideIcon,
} from 'lucide-react-native';

import { BottomSheet, BottomSheetItem } from '@/components/ui';

export type AttachmentType = 'image' | 'poll' | 'event' | 'contact';

const ITEMS: { type: AttachmentType; icon: LucideIcon; title: string; description: string }[] = [
  { type: 'image', icon: ImageIcon, title: 'Photo', description: 'Share an image link' },
  { type: 'poll', icon: ChartNoAxesColumn, title: 'Poll', description: 'Let the group vote' },
  { type: 'event', icon: CalendarDays, title: 'Event', description: 'Plan a time and place' },
  { type: 'contact', icon: UserRound, title: 'Contact', description: 'Share a phone number' },
];

interface AttachmentMenuProps {
  onSelect: (type: AttachmentType) => void;
  onClose: () => void;
}

export function AttachmentMenu({ onSelect, onClose }: AttachmentMenuProps) {
  return (
    <BottomSheet title="Share" onClose={onClose}>
      {ITEMS.map(({ type, ...item }) => (
        <BottomSheetItem key={type} {...item} onPress={() => onSelect(type)} />
      ))}
    </BottomSheet>
  );
}
