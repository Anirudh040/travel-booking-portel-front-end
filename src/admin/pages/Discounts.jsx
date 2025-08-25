// src/components/Discounts.js
import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // To generate unique IDs. Install with `npm install uuid`

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Button, Grid, Chip, IconButton,
  Menu, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Select, FormControl, InputLabel
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

// --- MOCK DATA (Initial state for the discounts) ---
const initialDiscounts = [
  { id: 'SUMMER25', title: 'Summer Sale', type: 'percentage', value: 25, status: 'Active', code: 'SUMMER25', appliesTo: 'All Flights', uses: 152 },
  { id: 'FIRSTFLIGHT', title: 'First Time Booker Offer', type: 'fixed', value: 1000, status: 'Active', code: 'WELCOME1K', appliesTo: 'First Flight Booking', uses: 89 },
  { id: 'DIWALI24', title: 'Diwali Special', type: 'percentage', value: 20, status: 'Scheduled', code: 'DIWALI2024', appliesTo: 'Tour Packages', uses: 0 },
  { id: 'MONSOON15', title: 'Monsoon Getaway', type: 'percentage', value: 15, status: 'Expired', code: 'RAINY15', appliesTo: 'Select Hotels', uses: 310 },
];

// A custom theme for this component
const theme = createTheme({
  palette: {
    primary: { main: '#673ab7' },
    secondary: { main: '#ffc107' },
    background: { default: '#f8f9fa' }, // A slightly off-white background
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        }
      }
    }
  }
});

export default function Discounts() {
  const [loading, setLoading] = useState(true);
  const [discounts, setDiscounts] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [currentOffer, setCurrentOffer] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuTarget, setMenuTarget] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setDiscounts(initialDiscounts);
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleMenuClick = (event, discount) => {
    setAnchorEl(event.currentTarget);
    setMenuTarget(discount);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuTarget(null);
  };

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setCurrentOffer({ title: '', code: '', type: 'percentage', value: '', status: 'Active', appliesTo: '' });
    setOpenModal(true);
  };

  const handleOpenEditModal = () => {
    if (!menuTarget) return;
    setModalMode('edit');
    setCurrentOffer(menuTarget);
    setOpenModal(true);
    handleMenuClose();
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentOffer(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentOffer(prev => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdateOffer = () => {
    if (modalMode === 'create') {
      const newDiscount = { ...currentOffer, id: uuidv4(), uses: 0 };
      setDiscounts(prev => [newDiscount, ...prev]);
    } else {
      setDiscounts(prev => prev.map(d => (d.id === currentOffer.id ? currentOffer : d)));
    }
    handleCloseModal();
  };

  const handleDuplicateOffer = () => {
    if (!menuTarget) return;
    const duplicatedOffer = { ...menuTarget, id: uuidv4(), title: `${menuTarget.title} (Copy)`, code: `${menuTarget.code}_COPY`, status: 'Scheduled', uses: 0 };
    setDiscounts(prev => [duplicatedOffer, ...prev]);
    handleMenuClose();
  };
  
  const handleDeactivateOffer = () => {
    if (!menuTarget) return;
    setDiscounts(prev => prev.map(d => (d.id === menuTarget.id ? { ...d, status: 'Expired' } : d)));
    handleMenuClose();
  };

  const getStatusChip = (status) => {
    const colorMap = { Active: 'success', Scheduled: 'info', Expired: 'default' };
    return <Chip label={status} color={colorMap[status]} size="small" sx={{ fontWeight: 'bold' }} />;
  };

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <CircularProgress color="primary" /> <Typography sx={{ ml: 2 }}>Loading Offers...</Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', p: 4 }}>
        <CssBaseline />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" color="text.primary">Discounts & Offers</Typography>
            <Typography color="text.secondary">Create and manage coupons, special offers, and promotional deals.</Typography>
          </Box>
          <Button variant="contained" color="primary" startIcon={<AddCircleOutlineIcon />} onClick={handleOpenCreateModal} sx={{ borderRadius: '20px', px: 3, py: 1.5, textTransform: 'none', fontWeight: 'bold' }}>
            Create New Offer
          </Button>
        </Box>

        <Grid container spacing={3}>
          {discounts.map((discount) => (
            <Grid item xs={12} md={6} lg={4} key={discount.id}>
              <Paper elevation={2} sx={{ display: 'flex', flexDirection: 'column', p: 2.5, height: '100%', borderLeft: `5px solid ${discount.type === 'percentage' ? theme.palette.primary.main : theme.palette.secondary.main}` }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">{discount.title}</Typography>
                    <Chip icon={discount.type === 'percentage' ? <LocalOfferIcon /> : <ConfirmationNumberIcon />} label={discount.code} variant="outlined" size="small" sx={{ mt: 0.5, cursor: 'pointer' }} />
                  </Box>
                  <IconButton size="small" onClick={(e) => handleMenuClick(e, discount)}><MoreVertIcon /></IconButton>
                </Box>
                <Box sx={{ my: 2, flexGrow: 1 }}>
                  <Typography variant="h4" color={discount.type === 'percentage' ? 'primary' : 'secondary.dark'} fontWeight="bold">
                    {discount.type === 'percentage' ? `${discount.value}% OFF` : `₹${Number(discount.value).toLocaleString()} OFF`}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">Applies to: {discount.appliesTo}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                  {getStatusChip(discount.status)}
                  <Typography variant="body2" color="text.secondary">Used {discount.uses.toLocaleString()} times</Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
        
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={handleOpenEditModal}><EditIcon fontSize="small" sx={{ mr: 1.5 }} /> Edit</MenuItem>
          <MenuItem onClick={handleDuplicateOffer}><FileCopyIcon fontSize="small" sx={{ mr: 1.5 }} /> Duplicate</MenuItem>
          <MenuItem onClick={handleDeactivateOffer} sx={{ color: 'error.main' }}><ToggleOffIcon fontSize="small" sx={{ mr: 1.5 }} /> Deactivate</MenuItem>
        </Menu>

        <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
          <DialogTitle fontWeight="bold">{modalMode === 'create' ? 'Create New Offer' : 'Edit Offer'}</DialogTitle>
          <DialogContent>
            <TextField name="title" label="Offer Title" value={currentOffer?.title || ''} fullWidth margin="dense" onChange={handleInputChange} autoFocus />
            <TextField name="code" label="Coupon Code" value={currentOffer?.code || ''} fullWidth margin="dense" onChange={handleInputChange} disabled={modalMode === 'edit'} />
            <FormControl fullWidth margin="dense">
              <InputLabel>Type</InputLabel>
              <Select name="type" value={currentOffer?.type || 'percentage'} label="Type" native onChange={handleInputChange}>
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </Select>
            </FormControl>
            <TextField name="value" label={currentOffer?.type === 'percentage' ? 'Percentage %' : 'Fixed Amount ₹'} value={currentOffer?.value || ''} type="number" fullWidth margin="dense" onChange={handleInputChange} />
            <TextField name="appliesTo" label="Applies To" value={currentOffer?.appliesTo || ''} fullWidth margin="dense" onChange={handleInputChange} />
          </DialogContent>
          <DialogActions sx={{ p: '16px 24px' }}>
            <Button onClick={handleCloseModal}>Cancel</Button>
            <Button onClick={handleAddOrUpdateOffer} variant="contained" disabled={!currentOffer?.title || !currentOffer?.code || !currentOffer?.value}>
              {modalMode === 'create' ? 'Create Offer' : 'Save Changes'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}