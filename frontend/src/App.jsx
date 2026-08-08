import React, { useState, useRef, useEffect } from 'react';
import { Box, Container } from '@mui/material';
import ChatHeader from './components/ChatHeader';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';

function App() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your Smart Search assistant. Ask me anything.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch(`http://127.0.0.1:8000/chat?query=${encodeURIComponent(userMessage)}`, {
        method: 'POST',
      });
      const data = await response.json();
      
      setMessages((prev) => [...prev, { sender: 'bot', text: data.answer || 'No response found.' }]);
    } catch (error) {
      setMessages((prev) => [...prev, { sender: 'bot', text: 'Error connecting to the backend server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: '#0f172a', color: '#f8fafc' }}>
      <ChatHeader />

      <Container maxWidth="md" sx={{ flex: 1, overflowY: 'auto', py: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {loading && <ChatMessage loading={true} />}
        <div ref={messagesEndRef} />
      </Container>

      <ChatInput input={input} setInput={setInput} onSubmit={handleSubmit} loading={loading} />
    </Box>
  );
}

export default App;