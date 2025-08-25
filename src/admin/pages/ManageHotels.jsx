import React, { useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Grid, Card, CardMedia, CardContent,
  CardActions, Button, IconButton, Chip, Rating, TextField, InputAdornment, Dialog,
  DialogTitle, DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon from '@mui/icons-material/Star';

// --- MOCK DATA (Simulating hotels from a database) ---
const initialHotels = [
  { id: uuidv4(), name: 'The Taj Mahal Palace', city: 'Mumbai', price: 19500, rating: 5, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=500' },
  { id: uuidv4(), name: 'The Oberoi Amarvilas', city: 'Agra', price: 25000, rating: 5, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500' },
  { id: uuidv4(), name: 'Leela Palace', city: 'Udaipur', price: 22000, rating: 4.5, status: 'Limited Rooms', imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500' },
  { id: uuidv4(), name: 'Trident Hotel', city: 'Jaipur', price: 8500, rating: 4, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500' },
  { id: uuidv4(), name: 'Goa Marriott Resort', city: 'Goa', price: 12000, rating: 4.5, status: 'Sold Out', imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500' },
];

const theme = createTheme({
  palette: {
    primary: { main: '#c62828' }, // A rich red
    secondary: { main: '#ffab00' }, // Amber for ratings
    background: { default: '#f9f9f9' },
  },
});

export default function ManageHotels() {
  const [loading, setLoading] = useState(true);
  const [hotels, setHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('All');

  // Modal State
  const [openModal, setOpenModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentHotel, setCurrentHotel] = useState(null);

  const cities = useMemo(() => ['All', ...new Set(initialHotels.map(h => h.city))], [initialHotels]);

  useEffect(() => {
    setTimeout(() => {
      setHotels(initialHotels);
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleOpenModal = (hotel = null) => {
    setIsEditMode(!!hotel);
    setCurrentHotel(hotel ? { ...hotel } : { name: '', city: '', price: '', rating: 3, status: 'Available', imageUrl: '' });
    setOpenModal(true);
  };
  const handleCloseModal = () => setOpenModal(false);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentHotel(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveHotel = () => {
    if (isEditMode) {
      setHotels(prev => prev.map(h => h.id === currentHotel.id ? currentHotel : h));
    } else {
      setHotels(prev => [{ ...currentHotel, id: uuidv4() }, ...prev]);
    }
    handleCloseModal();
  };
  
  const handleDeleteHotel = (hotelId) => setHotels(prev => prev.filter(h => h.id !== hotelId));
  
  const filteredHotels = useMemo(() => {
    return hotels
      .filter(h => cityFilter === 'All' || h.city === cityFilter)
      .filter(h => h.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [hotels, searchTerm, cityFilter]);

  const getStatusChip = (status) => {
    const colorMap = { 'Available': 'success', 'Limited Rooms': 'warning', 'Sold Out': 'error' };
    return <Chip label={status} color={colorMap[status]} size="small" />;
  };

  if (loading) { /* ... loading spinner JSX ... */ }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">Manage Hotels</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>
            Add New Hotel
          </Button>
        </Box>
        <Paper elevation={2} sx={{ p: 2, mb: 3, display: 'flex', gap: 2, borderRadius: '12px' }}>
          <TextField
            variant="outlined" size="small" placeholder="Search by hotel name..."
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} sx={{ flexGrow: 1 }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
          />
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>City</InputLabel>
            <Select value={cityFilter} label="City" onChange={(e) => setCityFilter(e.target.value)}>
              {cities.map(city => <MenuItem key={city} value={city}>{city}</MenuItem>)}
            </Select>
          </FormControl>
        </Paper>
        <Grid container spacing={3}>
          {filteredHotels.map((hotel) => (
            <Grid item xs={12} sm={6} md={4} key={hotel.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia component="img" height="160" image={hotel.imageUrl} alt={hotel.name} />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography gutterBottom variant="h6" component="div" fontWeight="bold">{hotel.name}</Typography>
                    {getStatusChip(hotel.status)}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 1 }}>
                    <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                    <Typography variant="body2">{hotel.city}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Rating value={hotel.rating} precision={0.5} readOnly emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />} />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>({hotel.rating})</Typography>
                  </Box>
                  <Typography variant="h5" fontWeight="bold" sx={{ mt: 2 }}>
                    ₹{Number(hotel.price).toLocaleString('en-IN')}<Typography variant="body2" component="span" color="text.secondary">/night</Typography>
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" startIcon={<EditIcon />} onClick={() => handleOpenModal(hotel)}>Edit</Button>
                  <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => handleDeleteHotel(hotel.id)}>Remove</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        {/* --- ADD/EDIT HOTEL MODAL --- */}
        <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
          <DialogTitle fontWeight="bold">{isEditMode ? 'Edit Hotel' : 'Add New Hotel'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}><TextField name="name" label="Hotel Name" value={currentHotel?.name || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="city" label="City" value={currentHotel?.city || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="price" label="Price per Night (₹)" type="number" value={currentHotel?.price || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="rating" label="Rating (1-5)" type="number" value={currentHotel?.rating || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select name="status" value={currentHotel?.status || 'Available'} label="Status" onChange={handleInputChange}>
                    <MenuItem value="Available">Available</MenuItem>
                    <MenuItem value="Limited Rooms">Limited Rooms</MenuItem>
                    <MenuItem value="Sold Out">Sold Out</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}><TextField name="imageUrl" label="Image URL" value={currentHotel?.imageUrl || ''} onChange={handleInputChange} fullWidth /></Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: '16px 24px' }}>
            <Button onClick={handleCloseModal}>Cancel</Button>
            <Button onClick={handleSaveHotel} variant="contained">Save</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}