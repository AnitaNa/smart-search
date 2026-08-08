import React from 'react';
import { Box, Paper, Typography, Avatar, CircularProgress } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';

export default function ChatMessage({ message, loading }) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ bgcolor: '#334155', width: 36, height: 36 }}>
          <SmartToyIcon fontSize="small" />
        </Avatar>
        <Paper elevation={1} sx={{ p: 2, bgcolor: '#1e293b', color: '#94a3b8', borderRadius: '20px 20px 20px 4px', border: '1px solid #334155', display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <CircularProgress size={16} sx={{ color: '#818cf8' }} />
          <Typography variant="body2">Thinking...</Typography>
        </Paper>
      </Box>
    );
  }

  const isUser = message.sender === 'user';

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, flexDirection: isUser ? 'row-reverse' : 'row' }}>
      <Avatar sx={{ bgcolor: isUser ? '#4f46e5' : '#334155', width: 36, height: 36 }}>
        {isUser ? <PersonIcon fontSize="small" /> : <SmartToyIcon fontSize="small" />}
      </Avatar>
      <Paper
        elevation={1}
        sx={{
          p: 2,
          maxWidth: '70%',
          bgcolor: isUser ? '#4f46e5' : '#1e293b',
          color: '#f8fafc',
          borderRadius: isUser ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
          wordBreak: 'break-word',
          border: isUser ? 'none' : '1px solid #334155',
        }}
      >
        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
          {message.text}
        </Typography>
      </Paper>
    </Box>
  );
}