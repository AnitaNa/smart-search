import React from 'react';
import { Paper, Typography } from '@mui/material';

export default function ChatHeader() {
  return (
    <Paper elevation={2} sx={{ py: 2, px: 3, bgcolor: '#1e293b', color: '#fff', borderRadius: 0, textAlign: 'center', borderBottom: '1px solid #334155' }}>
      <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1, color: '#818cf8' }}>
        Smart Search RAG Assistant
      </Typography>
    </Paper>
  );
}