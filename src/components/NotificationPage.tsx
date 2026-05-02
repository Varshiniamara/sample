'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useNotifications } from '@/hooks/useNotifications';
import { NotificationCard } from '@/components/NotificationCard';
import { FilterControls } from '@/components/FilterControls';

function TabPanel({ children, value, index }: { children: React.ReactNode; value: number; index: number }) {
  return value === index ? <Box>{children}</Box> : null;
}

export default function NotificationPage() {
  const [token, setToken] = useState<string>('');
  const [inputToken, setInputToken] = useState('');
  const [tab, setTab] = useState(0);

  const {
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
  } = useNotifications(token);

  function handleLogin() {
    setToken(inputToken.trim());
  }

  if (!token) {
    return (
      <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center" bgcolor="#f5f5f5">
        <Box bgcolor="#fff" p={4} borderRadius={2} boxShadow={3} maxWidth={400} width="100%">
          <Typography variant="h5" mb={2}>
            Campus Notifications
          </Typography>
          <Typography variant="body2" mb={3} color="textSecondary">
            Enter your auth token to see notifications.
          </Typography>
          <textarea
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
            placeholder="Paste your auth token here"
            style={{
              width: '100%',
              height: 100,
              padding: '8px',
              marginBottom: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '12px',
              fontFamily: 'monospace',
              resize: 'vertical',
            }}
          />
          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#1976d2',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            View Notifications
          </button>
        </Box>
      </Box>
    );
  }

  return (
    <Box minHeight="100vh" bgcolor="#f5f5f5">
      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <button
            onClick={() => setToken('')}
            style={{
              padding: '4px 12px',
              backgroundColor: '#fff',
              border: '1px solid #1976d2',
              borderRadius: '4px',
              color: '#1976d2',
              fontSize: '12px',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </Toolbar>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} centered>
          <Tab label="Priority Inbox" />
          <Tab label="All Notifications" />
        </Tabs>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TabPanel value={tab} index={0}>
          <Typography variant="h5" mb={2}>Priority Inbox</Typography>
          <FilterControls
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            topN={topN}
            onTopNChange={setTopN}
          />
          {loading ? (
            <CircularProgress />
          ) : priorityList.length === 0 ? (
            <Alert severity="info">No notifications</Alert>
          ) : (
            priorityList.map((n) => (
              <NotificationCard
                key={n.id}
                notification={n}
                isRead={isRead(n.id)}
                onClick={() => markAsRead(n.id)}
              />
            ))
          )}
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <Typography variant="h5" mb={2}>All Notifications</Typography>
          <FilterControls
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            topN={topN}
            onTopNChange={setTopN}
          />
          {loading ? (
            <CircularProgress />
          ) : allList.length === 0 ? (
            <Alert severity="info">No notifications</Alert>
          ) : (
            allList.slice(0, topN).map((n) => (
              <NotificationCard
                key={n.id}
                notification={n}
                isRead={isRead(n.id)}
                onClick={() => markAsRead(n.id)}
              />
            ))
          )}
        </TabPanel>
      </Container>
    </Box>
  );
}
