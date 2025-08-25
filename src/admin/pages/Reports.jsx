import React, { useState } from 'react';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, Button, Grid, Card, CardContent, CardActions,
  Snackbar, Alert, CircularProgress
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import AssessmentIcon from '@mui/icons-material/Assessment';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import FlightClassIcon from '@mui/icons-material/FlightClass';
import HotelIcon from '@mui/icons-material/Hotel';
import SecurityIcon from '@mui/icons-material/Security';

// --- MOCK DATA (List of available reports) ---
const availableReports = [
  { title: 'Financial Summary', description: 'Monthly revenue, profit, and expenses.', icon: <MonetizationOnIcon fontSize="large" />, color: '#2e7d32' },
  { title: 'User Activity Report', description: 'Sign-ups, logins, and booking trends by user.', icon: <PeopleAltIcon fontSize="large" />, color: '#1976d2' },
  { title: 'Sales & Bookings', description: 'Detailed breakdown of all confirmed bookings.', icon: <AssessmentIcon fontSize="large" />, color: '#ed6c02' },
  { title: 'Flight Performance', description: 'Popular routes, airline performance, and occupancy rates.', icon: <FlightClassIcon fontSize="large" />, color: '#0288d1' },
  { title: 'Hotel Occupancy', description: 'Occupancy rates, popular hotels, and booking windows.', icon: <HotelIcon fontSize="large" />, color: '#c62828' },
  { title: 'Security & Audit', description: 'Admin actions, failed logins, and system alerts.', icon: <SecurityIcon fontSize="large" />, color: '#37474f' },
];

const theme = createTheme({
  palette: {
    background: { default: '#f4f6f8' },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});

export default function Reports() {
  const [generating, setGenerating] = useState(null); // Holds the title of the report being generated
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleGenerateReport = (title) => {
    setGenerating(title);
    // Simulate a network request to generate the report
    setTimeout(() => {
      setGenerating(null);
      setSnackbarOpen(true);
    }, 2000);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">Generate Reports</Typography>
          <Typography color="text.secondary">Select a report module to generate and download the latest data.</Typography>
        </Box>

        <Grid container spacing={3}>
          {availableReports.map((report) => (
            <Grid item xs={12} sm={6} md={4} key={report.title}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: '12px', transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 6 } }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ color: report.color, mb: 2 }}>{report.icon}</Box>
                  <Typography variant="h6" component="div" gutterBottom>{report.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{report.description}</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', p: 2 }}>
                  <Button
                    variant="contained"
                    sx={{ backgroundColor: report.color, '&:hover': { backgroundColor: report.color, opacity: 0.9 }, width: '150px', height: '36px' }}
                    onClick={() => handleGenerateReport(report.title)}
                    disabled={!!generating} // Disable all buttons while one is generating
                  >
                    {generating === report.title ? <CircularProgress size={24} color="inherit" /> : 'Generate'}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Snackbar open={snackbarOpen} autoHideDuration={4000} onClose={handleSnackbarClose}>
          <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
            Report generated successfully! Your download will begin shortly.
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}