import { Notification, NotificationType } from '@/types';

const API_URL = 'http://20.207.122.201/evaluation-service/notifications';

export async function getNotifications(token: string): Promise<Notification[]> {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to load notifications');
  const data = await res.json();
  return data.notifications || [];
}

export function filterByType(list: Notification[], type: NotificationType | 'All'): Notification[] {
  if (type === 'All') return list;
  return list.filter(n => n.type === type);
}

export function sortByPriority(list: Notification[]): Notification[] {
  const order = { Placement: 3, Result: 2, Event: 1 };
  return [...list].sort((a, b) => {
    const diff = order[b.type] - order[a.type];
    if (diff !== 0) return diff;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
}

export function getTopN(list: Notification[], n: number): Notification[] {
  return sortByPriority(list).slice(0, n);
}

export function getTypeColor(type: NotificationType): string {
  if (type === 'Placement') return '#d32f2f';
  if (type === 'Result') return '#f57c00';
  return '#388e3c';
}
