// src/components/CustomerSupport.js
import React, { useState, useEffect } from 'react';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Grid, List, ListItem, ListItemButton,
  ListItemAvatar, Avatar, ListItemText, Tabs, Tab, TextField, Button, Divider, Chip
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SendIcon from '@mui/icons-material/Send';

// --- MOCK DATA (Simulating tickets from a database) ---
const initialTickets = [
  {
    id: 'TICKET-001',
    user: { name: 'Priya Sharma', initial: 'PS' },
    subject: 'Refund request for BK-0488',
    status: 'Open',
    timestamp: '2025-08-21 10:30 AM',
    conversation: [
      { sender: 'user', text: 'Hello, I had to cancel my booking BK-0488 due to an emergency. I was told I am eligible for a full refund. When can I expect it?' },
    ],
  },
  {
    id: 'TICKET-002',
    user: { name: 'Rohan Verma', initial: 'RV' },
    subject: 'Issue with applying coupon SUMMER25',
    status: 'Pending',
    timestamp: '2025-08-20 04:15 PM',
    conversation: [
      { sender: 'user', text: 'Hi, the coupon code SUMMER25 is not working. It says it\'s invalid.' },
      { sender: 'admin', text: 'Hi Rohan, thanks for reaching out. Could you please let us know which flight or hotel you are trying to book? The offer might be specific to certain routes.' },
    ],
  },
  {
    id: 'TICKET-003',
    user: { name: 'Anjali Singh', initial: 'AS' },
    subject: 'Feedback on my recent trip to Goa',
    status: 'Resolved',
    timestamp: '2025-08-19 11:00 AM',
    conversation: [
      { sender: 'user', text: 'Just wanted to say the hotel booking was seamless and the property was excellent. Great service!' },
      { sender: 'admin', text: 'That\'s wonderful to hear, Anjali! We\'re so glad you had a great experience. We look forward to helping you with your future travels.' },
    ],
  },
];

// A custom theme for a clean, professional look
const theme = createTheme({
  palette: {
    primary: { main: '#00796b' }, // A calming teal
    background: { default: '#eceff1', paper: '#ffffff' },
  },
});

export default function CustomerSupport() {
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tab, setTab] = useState('Open');
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setTickets(initialTickets);
      // Automatically select the first open ticket
      setSelectedTicket(initialTickets.find(t => t.status === 'Open'));
      setLoading(false);
    }, 1200);
  }, []);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
    // Select the first ticket in the new filtered list
    const firstTicketInTab = tickets.find(t => t.status === newValue);
    setSelectedTicket(firstTicketInTab || null);
  };
  
  const handleSendReply = () => {
    if (!replyText.trim() || !selectedTicket) return;
    
    const newReply = { sender: 'admin', text: replyText };
    
    const updatedTickets = tickets.map(ticket => {
      if (ticket.id === selectedTicket.id) {
        // Create a new conversation array with the new reply
        const updatedConversation = [...ticket.conversation, newReply];
        // If the ticket was open, move it to pending
        const newStatus = ticket.status === 'Open' ? 'Pending' : ticket.status;
        return { ...ticket, conversation: updatedConversation, status: newStatus };
      }
      return ticket;
    });

    setTickets(updatedTickets);
    // Also update the selected ticket in real-time
    setSelectedTicket(prev => ({
      ...prev,
      conversation: [...prev.conversation, newReply],
      status: prev.status === 'Open' ? 'Pending' : prev.status,
    }));
    setReplyText(''); // Clear the input field
  };
  
  const filteredTickets = tickets.filter(ticket => ticket.status === tab);

  if (loading) { /* ... loading spinner JSX ... */ }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)' }}>
        <CssBaseline />
        <Typography variant="h4" gutterBottom fontWeight="bold">Customer Support Center</Typography>
        
        <Paper elevation={3} sx={{ display: 'flex', height: '75vh', borderRadius: '12px' }}>
          {/* Left Panel: Ticket List */}
          <Box sx={{ width: '35%', borderRight: '1px solid #ddd' }}>
            <Tabs value={tab} onChange={handleTabChange} variant="fullWidth">
              <Tab label="Open" value="Open" />
              <Tab label="Pending" value="Pending" />
              <Tab label="Resolved" value="Resolved" />
            </Tabs>
            <List sx={{ height: 'calc(100% - 48px)', overflowY: 'auto' }}>
              {filteredTickets.map(ticket => (
                <ListItemButton key={ticket.id} selected={selectedTicket?.id === ticket.id} onClick={() => setSelectedTicket(ticket)}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{ticket.user.initial}</Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={ticket.user.name}
                    secondary={ticket.subject}
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Box>
          
          {/* Right Panel: Conversation View */}
          <Box sx={{ width: '65%', display: 'flex', flexDirection: 'column' }}>
            {selectedTicket ? (
              <>
                <Box sx={{ p: 2, borderBottom: '1px solid #ddd' }}>
                  <Typography variant="h6">{selectedTicket.subject}</Typography>
                  <Typography variant="body2" color="text.secondary">Ticket ID: {selectedTicket.id} | Status: <Chip label={selectedTicket.status} size="small" color={selectedTicket.status === 'Open' ? 'error' : 'default'} /></Typography>
                </Box>

                <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', bgcolor: '#f5f5f5' }}>
                  {selectedTicket.conversation.map((msg, index) => (
                    <Box key={index} sx={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-start' : 'flex-end', mb: 2 }}>
                      <Paper elevation={1} sx={{ p: 1.5, maxWidth: '70%', borderRadius: '10px', bgcolor: msg.sender === 'user' ? 'white' : 'primary.main', color: msg.sender === 'user' ? 'black' : 'white' }}>
                        <Typography variant="body2">{msg.text}</Typography>
                      </Paper>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ p: 2, borderTop: '1px solid #ddd', display: 'flex', gap: 2 }}>
                  <TextField fullWidth variant="outlined" size="small" placeholder="Type your reply..." value={replyText} onChange={(e) => setReplyText(e.target.value)} />
                  <Button variant="contained" endIcon={<SendIcon />} onClick={handleSendReply}>Send</Button>
                </Box>
              </>
            ) : (
              <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="text.secondary">Select a ticket to view the conversation</Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}