import { useState, useEffect } from 'react';
import { Notification, NotificationType } from '@/types';
import { getNotifications, filterByType, sortByPriority, getTopN } from '@/utils/api';

export function useNotifications(token: string) {
  const [allNotifications, setAllNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedType, setSelectedType] = useState<NotificationType | 'All'>('All');
  const [topN, setTopN] = useState(10);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function load() {
      if (!token) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const data = await getNotifications(token);
        setAllNotifications(data);
      } catch (err) {
        setError('Could not load notifications. Check your token.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  const filtered = filterByType(allNotifications, selectedType);
  const priorityList = getTopN(allNotifications, topN);
  const allList = sortByPriority(filtered);

  function markAsRead(id: string) {
    setReadIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }

  function isRead(id: string) {
    return readIds.has(id);
  }

  return {
    allList,
    priorityList,
    loading,
    error,
    selectedType,
    setSelectedType,
    topN,
    setTopN,
    markAsRead,
    isRead,
  };
}
