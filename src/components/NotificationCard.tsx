import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Notification } from '@/types';
import { getTypeColor } from '@/utils/api';

interface CardProps {
  notification: Notification;
  isRead: boolean;
  onClick: () => void;
}

export function NotificationCard({ notification, isRead, onClick }: CardProps) {
  const color = getTypeColor(notification.type);

  return (
    <Card
      onClick={onClick}
      sx={{
        mb: 1.5,
        borderLeft: `4px solid ${color}`,
        backgroundColor: isRead ? '#f5f5f5' : '#ffffff',
        cursor: 'pointer',
        '&:hover': { boxShadow: 2 },
      }}
    >
      <CardContent sx={{ py: 1.5, px: 2 }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Chip
            label={notification.type}
            size="small"
            sx={{
              backgroundColor: color,
              color: '#fff',
              fontWeight: 'bold',
              height: 22,
              fontSize: '0.7rem',
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: isRead ? 'normal' : 'medium', color: '#212121' }}
            >
              {notification.message}
            </Typography>
            <Typography variant="caption" sx={{ color: '#757575' }}>
              {notification.timestamp}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
