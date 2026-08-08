import React from 'react';
import { Box, Container, TextField, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export default function ChatInput({ input, setInput, onSubmit, loading }) {
  return (
    <Box component="footer" sx={{ p: 2, bgcolor: '#1e293b', borderTop: '1px solid #334155' }}>
      <Container maxWidth="md">
        <form onSubmit={onSubmit} style={{ display: 'flex', gap: '12px' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your question here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            size="small"
            sx={{
              input: { color: '#f8fafc' },
              '& .MuiOutlinedInput-root': {
                bgcolor: '#0f172a',
                borderRadius: '12px',
                '& fieldset': { borderColor: '#334155' },
                '&:hover fieldset': { borderColor: '#4f46e5' },
                '&.Mui-focused fieldset': { borderColor: '#6366f1' },
              },
              '& .MuiInputBase-input::placeholder': { color: '#64748b', opacity: 1 },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={loading || !input.trim()}
            endIcon={<SendIcon />}
            sx={{
              bgcolor: '#4f46e5',
              '&:hover': { bgcolor: '#4338ca' },
              borderRadius: '12px',
              textTransform: 'none',
              px: 3,
            }}
          >
            Send
          </Button>
        </form>
      </Container>
    </Box>
  );
}