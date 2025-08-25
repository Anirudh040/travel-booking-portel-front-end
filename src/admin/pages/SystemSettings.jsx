import React, { useState, useEffect } from 'react';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, Button, Grid, TextField, Switch, FormControlLabel,
  Tabs, Tab, Snackbar, Alert, CircularProgress, Select, MenuItem, InputLabel, FormControl
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SaveIcon from '@mui/icons-material/Save';
import SettingsIcon from '@mui/icons-material/Settings';

// --- MOCK DATA (Simulating settings loaded from a database) ---
const initialSettings = {
  // General Settings
  portalName: 'Travel Booking Portal',
  defaultCurrency: 'INR',
  maintenanceMode: false,
  // Payment Gateway Settings
  razorpayApiKey: 'rzp_test_12345ABCDE',
  paytmMerchantId: 'paytm_test_67890FGHIJ',
  enableUpi: true,
  enableCards: true,
  // Notification Settings
  adminEmail: 'admin@travel.com',
  newUserEmail: true,
  bookingConfirmationSms: false,
};

const theme = createTheme({
  palette: {
    primary: { main: '#3f51b5' }, // Indigo
    background: { default: '#f4f6f8' },
  },
});

// A helper component for Tab Panels
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function SystemSettings() {
  const [settings, setSettings] = useState(initialSettings);
  const [tab, setTab] = useState(0);
  const [isDirty, setIsDirty] = useState(false); // Tracks if any changes have been made
  const [isSaving, setIsSaving] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Check for changes to enable/disable the save button
  useEffect(() => {
    setIsDirty(JSON.stringify(settings) !== JSON.stringify(initialSettings));
  }, [settings]);

  const handleTabChange = (event, newValue) => setTab(newValue);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSettings(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };
  
  const handleSave = () => {
    setIsSaving(true);
    // Simulate saving to a backend
    setTimeout(() => {
      // In a real app, you'd update your initial settings state here on success
      setIsSaving(false);
      setIsDirty(false); // Reset dirty state after saving
      setSnackbarOpen(true);
    }, 1500);
  };
  
  const handleSnackbarClose = () => setSnackbarOpen(false);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold">System Settings</Typography>
            <Typography color="text.secondary">Manage global configurations and portal settings.</Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={isSaving ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
            disabled={!isDirty || isSaving}
            onClick={handleSave}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </Box>
        
        <Paper elevation={3} sx={{ borderRadius: '12px' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tab} onChange={handleTabChange} aria-label="settings tabs">
              <Tab label="General" />
              <Tab label="Payment Gateways" />
              <Tab label="Notifications" />
            </Tabs>
          </Box>
          
          {/* General Settings Tab */}
          <TabPanel value={tab} index={0}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField name="portalName" label="Portal Name" value={settings.portalName} onChange={handleInputChange} fullWidth helperText="The public name of your travel portal." />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Default Currency</InputLabel>
                  <Select name="defaultCurrency" value={settings.defaultCurrency} label="Default Currency" onChange={handleInputChange}>
                    <MenuItem value="INR">INR (Indian Rupee)</MenuItem>
                    <MenuItem value="USD">USD (US Dollar)</MenuItem>
                    <MenuItem value="EUR">EUR (Euro)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel control={<Switch name="maintenanceMode" checked={settings.maintenanceMode} onChange={handleInputChange} />} label="Enable Maintenance Mode" />
                <Typography variant="caption" display="block" color="text.secondary">Puts the portal offline for visitors and shows a maintenance page.</Typography>
              </Grid>
            </Grid>
          </TabPanel>
          
          {/* Payment Gateways Tab */}
          <TabPanel value={tab} index={1}>
            <Typography variant="h6" gutterBottom>API Keys</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}><TextField name="razorpayApiKey" label="Razorpay API Key" value={settings.razorpayApiKey} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={12} md={6}><TextField name="paytmMerchantId" label="Paytm Merchant ID" value={settings.paytmMerchantId} onChange={handleInputChange} fullWidth /></Grid>
            </Grid>
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>Accepted Methods</Typography>
            <FormControlLabel control={<Switch name="enableUpi" checked={settings.enableUpi} onChange={handleInputChange} />} label="Enable UPI Payments" />
            <FormControlLabel control={<Switch name="enableCards" checked={settings.enableCards} onChange={handleInputChange} />} label="Enable Credit/Debit Cards" />
          </TabPanel>

          {/* Notifications Tab */}
          <TabPanel value={tab} index={2}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField name="adminEmail" label="Admin Notification Email" type="email" value={settings.adminEmail} onChange={handleInputChange} fullWidth helperText="Email address for receiving system alerts." />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel control={<Switch name="newUserEmail" checked={settings.newUserEmail} onChange={handleInputChange} />} label="Send welcome email to new users" />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel control={<Switch name="bookingConfirmationSms" checked={settings.bookingConfirmationSms} onChange={handleInputChange} />} label="Send booking confirmation SMS to users" />
              </Grid>
            </Grid>
          </TabPanel>
        </Paper>
        
        <Snackbar open={snackbarOpen} autoHideDuration={4000} onClose={handleSnackbarClose}>
          <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
            Settings saved successfully!
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}