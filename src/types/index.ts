export type NotificationType = 'Placement' | 'Result' | 'Event';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  timestamp: string;
}
