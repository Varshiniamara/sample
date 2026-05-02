import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, Typography } from '@mui/material';
import { NotificationType } from '@/types';

interface Props {
  selectedType: NotificationType | 'All';
  onTypeChange: (type: NotificationType | 'All') => void;
  topN: number;
  onTopNChange: (n: number) => void;
}

export function FilterControls({ selectedType, onTypeChange, topN, onTopNChange }: Props) {
  return (
    <Box sx={{ p: 2, backgroundColor: '#f8f9fa', borderRadius: 2, mb: 3 }}>
      <Box display="flex" flexWrap="wrap" gap={3} alignItems="center">
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={selectedType}
            label="Type"
            onChange={(e) => onTypeChange(e.target.value as NotificationType | 'All')}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>

        <Box>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Show top <strong>{topN}</strong> notifications
          </Typography>
          <Box display="flex" gap={1}>
            {[10, 15, 20].map((n) => (
              <Box
                key={n}
                onClick={() => onTopNChange(n)}
                sx={{
                  px: 2,
                  py: 0.5,
                  border: '1px solid #1976d2',
                  borderRadius: 1,
                  cursor: 'pointer',
                  backgroundColor: topN === n ? '#1976d2' : '#ffffff',
                  color: topN === n ? '#fff' : '#1976d2',
                  fontWeight: 'bold',
                  fontSize: '0.875rem',
                }}
              >
                {n}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
