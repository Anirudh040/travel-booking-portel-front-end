// src/components/AuditLogs.js
import React, { useState, useEffect } from 'react';

// MUI Core & Lab Components for the new style
import { 
  Box, 
  Paper, 
  Typography, 
  CssBaseline, 
  CircularProgress,
  TextField,
  Chip,
  Stack
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot, TimelineOppositeContent } from '@mui/lab';

// MUI Icons for different log actions
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import InfoIcon from '@mui/icons-material/Info';

// --- MOCK DATA (Simulating log data from a server) ---
const mockLogs = [
  { id: 1, level: 'INFO', timestamp: '2025-08-21 12:15:30 IST', admin: 'admin@travel.com', action: 'User login success.', details: { ip: '203.0.113.75' }, icon: <VpnKeyIcon /> },
  { id: 2, level: 'INFO', timestamp: '2025-08-21 12:10:05 IST', admin: 'ops@travel.com', action: 'Updated flight details for flight F-789.', details: { flightId: 'F-789', changes: 'price, departureTime' }, icon: <EditIcon /> },
  { id: 3, level: 'WARN', timestamp: '2025-08-21 12:05:11 IST', admin: 'admin@travel.com', action: 'Failed login attempt for user: john.doe.', details: { ip: '198.51.100.12' }, icon: <ReportProblemIcon /> },
  { id: 4, level: 'INFO', timestamp: '2025-08-21 11:50:22 IST', admin: 'jane.doe@travel.com', action: 'Added new hotel listing: "The Grand Vista".', details: { hotelId: 'H-102' }, icon: <AddCircleOutlineIcon /> },
  { id: 5, level: 'ERROR', timestamp: '2025-08-21 11:45:00 IST', admin: 'SYSTEM', action: 'Database connection failed.', details: { error: 'Connection timeout' }, icon: <DeleteOutlineIcon /> },
  { id: 6, level: 'INFO', timestamp: '2025-08-21 11:30:15 IST', admin: 'ops@travel.com', action: 'Processed refund for booking BK-0488.', details: { bookingId: 'BK-0488', amount: '₹12,500.00' }, icon: <InfoIcon /> },
];

// A custom DARK THEME for this specific component
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    primary: {
      main: '#90caf9', // A lighter blue for dark mode
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Fira Code", "Roboto Mono", monospace', // Monospace font for a technical feel
    h4: { fontWeight: 700 },
  },
});

export default function AuditLogs() {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setLogs(mockLogs);
      setLoading(false);
    }, 1500);
  }, []);

  const getSeverityStyles = (level) => {
    switch (level) {
      case 'INFO': return { color: 'primary', variant: 'outlined' };
      case 'WARN': return { color: 'warning', variant: 'filled' };
      case 'ERROR': return { color: 'error', variant: 'filled' };
      default: return { color: 'grey', variant: 'outlined' };
    }
  };

  const filteredLogs = logs
    .filter(log => filter === 'ALL' || log.level === filter)
    .filter(log => 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
      log.admin.toLowerCase().includes(searchTerm.toLowerCase())
    );

  if (loading) {
    return (
      <ThemeProvider theme={darkTheme}>
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Loading Audit Trail...</Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', p: 4 }}>
        <CssBaseline />

        {/* --- HEADER & FILTERS --- */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>Audit & Activity Logs</Typography>
          <Typography color="text.secondary">Track all system and admin activities for accountability and security.</Typography>
          <Paper sx={{ p: 2, mt: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              label="Search logs..."
              variant="outlined"
              size="small"
              fullWidth
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Stack direction="row" spacing={1}>
              {['ALL', 'INFO', 'WARN', 'ERROR'].map(level => (
                <Chip
                  key={level}
                  label={level}
                  clickable
                  color={filter === level ? 'primary' : 'default'}
                  onClick={() => setFilter(level)}
                />
              ))}
            </Stack>
          </Paper>
        </Box>

        {/* --- TIMELINE --- */}
        <Timeline position="alternate">
          {filteredLogs.map((log, index) => (
            <TimelineItem key={log.id}>
              <TimelineOppositeContent color="text.secondary" sx={{ m: 'auto 0' }}>
                {log.timestamp}
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot {...getSeverityStyles(log.level)}>
                  {log.icon}
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: '12px', px: 2 }}>
                <Paper elevation={6} sx={{ p: 2 }}>
                  <Typography variant="h6" component="span">{log.action}</Typography>
                  <Typography color="text.secondary">by {log.admin}</Typography>
                  <pre style={{ 
                    background: '#2d2d2d', 
                    padding: '8px', 
                    borderRadius: '4px', 
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-all',
                    fontSize: '0.8rem'
                  }}>
                    {JSON.stringify(log.details, null, 2)}
                  </pre>
                </Paper>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        {filteredLogs.length === 0 && (
          <Typography align="center" color="text.secondary" sx={{ mt: 4 }}>
            No logs found matching your criteria.
          </Typography>
        )}
      </Box>
    </ThemeProvider>
  );
}