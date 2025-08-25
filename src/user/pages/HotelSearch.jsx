import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid'; // For unique booking IDs

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, Button, Grid, TextField,
  Card, CardMedia, CardContent, Chip, Rating, Skeleton, Stack, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, CircularProgress
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import WifiIcon from '@mui/icons-material/Wifi';
import PoolIcon from '@mui/icons-material/Pool';
import FreeBreakfastIcon from '@mui/icons-material/FreeBreakfast';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// --- MOCK DATA ---
const mockHotelResults = [
  { id: 'HOTEL-001', name: 'The Taj Mahal Palace', city: 'Mumbai', price: 19500, rating: 5, amenities: ['wifi', 'breakfast'], imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=500' },
  { id: 'HOTEL-002', name: 'The Oberoi Amarvilas', city: 'Agra', price: 25000, rating: 5, amenities: ['wifi', 'pool', 'breakfast'], imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500' },
  { id: 'HOTEL-003', name: 'Leela Palace', city: 'Udaipur', price: 22000, rating: 4.5, amenities: ['wifi', 'pool', 'breakfast'], imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500' },
  { id: 'HOTEL-004', name: 'Trident Hotel', city: 'Jaipur', price: 8500, rating: 4, amenities: ['wifi','pool', 'breakfast'], imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500' },
];

const theme = createTheme({
  palette: {
    primary: { main: '#c62828' },
    background: { default: '#f9f9f9' },
  },
});

// Skeleton loader for hotel cards
const HotelCardSkeleton = () => (
  <Grid item xs={12} sm={6} md={4} lg={3}>
    <Card sx={{ borderRadius: '12px' }}>
      <Skeleton variant="rectangular" height={160} />
      <CardContent>
        <Skeleton variant="text" sx={{ fontSize: '1.25rem' }} width="80%" />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="60%" />
      </CardContent>
    </Card>
  </Grid>
);

export default function HotelSearch() {
  const [checkInDate, setCheckInDate] = useState(new Date('2025-08-21'));
  const [checkOutDate, setCheckOutDate] = useState(new Date('2025-08-22'));
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Booking state
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [guestDetails, setGuestDetails] = useState({ name: '', email: '', guests: 1, rooms: 1, requests: '' });
  const [bookingConfirmed, setBookingConfirmed] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  const handleSearch = () => {
    setSearching(true);
    setHasSearched(true);
    setTimeout(() => {
      setResults(mockHotelResults);
      setSearching(false);
    }, 2000);
  };

  const handleViewDealClick = (hotel) => {
    setSelectedHotel(hotel);
    setGuestModalOpen(true);
  };

  const handleGuestDetailsSubmit = (e) => {
    e.preventDefault();
    setGuestModalOpen(false);
    setPaymentModalOpen(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setProcessingPayment(true);
    setTimeout(() => {
      const bookingId = `BK-${uuidv4().slice(0, 8).toUpperCase()}`;
      const newBooking = {
        ...selectedHotel,
        bookingId,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        ...guestDetails,
      };
      setBookingConfirmed(newBooking);
      setMyBookings(prev => [...prev, newBooking]);
      setProcessingPayment(false);
      setPaymentModalOpen(false);
    }, 2000);
  };

  const resetBookingFlow = () => {
    setSelectedHotel(null);
    setBookingConfirmed(null);
    setGuestDetails({ name: '', email: '', guests: 1, rooms: 1, requests: '' });
  };

  const getAmenityIcon = (amenity) => {
    const iconMap = {
      wifi: <WifiIcon fontSize="small" titleAccess="Free Wifi" />,
      pool: <PoolIcon fontSize="small" titleAccess="Swimming Pool" />,
      breakfast: <FreeBreakfastIcon fontSize="small" titleAccess="Free Breakfast" />,
    };
    return iconMap[amenity] || null;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Box sx={{ p: 3, bgcolor: 'background.default' }}>
          <CssBaseline />
          <Typography variant="h4" gutterBottom fontWeight="bold">Find your perfect stay</Typography>
          
          {/* Search Bar */}
          <Paper elevation={3} sx={{ p: 2, borderRadius: '16px', mb: 4 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}><TextField label="Destination" defaultValue="Mumbai" fullWidth /></Grid>
              <Grid item xs={6} sm={3}><DatePicker label="Check-in" value={checkInDate} onChange={setCheckInDate} renderInput={(params) => <TextField {...params} fullWidth />} /></Grid>
              <Grid item xs={6} sm={3}><DatePicker label="Check-out" value={checkOutDate} onChange={setCheckOutDate} renderInput={(params) => <TextField {...params} fullWidth />} /></Grid>
              <Grid item xs={12} sm={2}><Button variant="contained" size="large" fullWidth onClick={handleSearch} startIcon={<SearchIcon />} sx={{ height: '56px' }}>Search</Button></Grid>
            </Grid>
          </Paper>

          {/* Results */}
          <Box>
            <Grid container spacing={3}>
              {searching ? (
                Array.from(new Array(4)).map((_, index) => <HotelCardSkeleton key={index} />)
              ) : (
                results.map(hotel => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={hotel.id}>
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="160"
                        image={hotel.imageUrl}
                        alt={hotel.name}
                        sx={{
                          transition: 'transform 0.3s ease-in-out',
                          cursor: 'pointer',
                          '&:hover': { transform: 'scale(1.05)' },
                        }}
                      />
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography gutterBottom variant="h6" component="div" fontWeight="bold">{hotel.name}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Rating value={hotel.rating} precision={0.5} readOnly size="small" emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />} />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>({hotel.rating})</Typography>
                        </Box>
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                          {hotel.amenities.map(amenity => (
                            <Chip
                              key={amenity}
                              icon={getAmenityIcon(amenity)}
                              label={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                              variant="outlined"
                              size="small"
                            />
                          ))}
                        </Stack>
                        <Typography variant="h5" fontWeight="bold">
                          ₹{hotel.price.toLocaleString('en-IN')}
                          <Typography variant="body2" component="span" color="text.secondary">/night</Typography>
                        </Typography>
                      </CardContent>
                      <Button variant="contained" sx={{ m: 2 }} onClick={() => handleViewDealClick(hotel)}>
                        View Deal
                      </Button>
                    </Card>
                  </Grid>
                ))
              )}
            </Grid>
          </Box>

          {/* My Bookings Section */}
          {myBookings.length > 0 && (
            <Box sx={{ mt: 6 }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">My Bookings</Typography>
              <Grid container spacing={3}>
                {myBookings.map(b => (
                  <Grid item xs={12} md={6} key={b.bookingId}>
                    <Paper sx={{ p: 2.5, borderRadius: '12px' }}>
                      <Typography variant="h6">{b.name} ({b.city})</Typography>
                      <Typography variant="body2" color="text.secondary">Booking ID: {b.bookingId}</Typography>
                      <Typography sx={{ mt: 1 }}>Check-in: {formatDate(b.checkIn)}</Typography>
                      <Typography>Check-out: {formatDate(b.checkOut)}</Typography>
                      <Typography>Guest: <strong>{b.name}</strong></Typography>
                      <Typography>Rooms: {b.rooms}, Guests: {b.guests}</Typography>
                      {b.requests && <Typography>Requests: {b.requests}</Typography>}
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Box>

        {/* Guest Details Modal */}
        <Dialog open={guestModalOpen} onClose={() => setGuestModalOpen(false)} component="form" onSubmit={handleGuestDetailsSubmit}>
          <DialogTitle>Enter Guest Details</DialogTitle>
          <DialogContent>
            <Typography variant="h6">{selectedHotel?.name}</Typography>
            <Typography gutterBottom color="text.secondary">{selectedHotel?.city}</Typography>
            <TextField autoFocus required margin="dense" label="Full Name" fullWidth onChange={(e) => setGuestDetails({ ...guestDetails, name: e.target.value })} />
            <TextField required margin="dense" label="Email Address" type="email" fullWidth onChange={(e) => setGuestDetails({ ...guestDetails, email: e.target.value })} />
            <TextField required margin="dense" label="Number of Guests" type="number" fullWidth onChange={(e) => setGuestDetails({ ...guestDetails, guests: e.target.value })} />
            <TextField required margin="dense" label="Number of Rooms" type="number" fullWidth onChange={(e) => setGuestDetails({ ...guestDetails, rooms: e.target.value })} />
            <TextField margin="dense" label="Special Requests" fullWidth multiline rows={2} onChange={(e) => setGuestDetails({ ...guestDetails, requests: e.target.value })} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setGuestModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Proceed to Payment</Button>
          </DialogActions>
        </Dialog>

        {/* Payment Modal */}
        <Dialog open={paymentModalOpen} onClose={() => setPaymentModalOpen(false)} component="form" onSubmit={handlePaymentSubmit}>
          <DialogTitle>Complete Your Payment</DialogTitle>
          <DialogContent>
            <Typography variant="h6" gutterBottom>Total Amount: ₹{selectedHotel?.price.toLocaleString('en-IN')}</Typography>
            <TextField required margin="dense" label="Card Number" placeholder="xxxx xxxx xxxx xxxx" fullWidth />
            <Grid container spacing={2}>
              <Grid item xs={6}><TextField required margin="dense" label="Expiry (MM/YY)" placeholder="MM/YY" fullWidth /></Grid>
              <Grid item xs={6}><TextField required margin="dense" label="CVV" placeholder="123" fullWidth /></Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPaymentModalOpen(false)} disabled={processingPayment}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={processingPayment}>
              {processingPayment ? <CircularProgress size={24} color="inherit" /> : `Pay ₹${selectedHotel?.price.toLocaleString('en-IN')}`}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Confirmation Modal */}
        <Dialog open={!!bookingConfirmed} onClose={resetBookingFlow}>
          <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
            <CheckCircleIcon color="success" sx={{ mr: 1 }} /> Booking Confirmed!
          </DialogTitle>
          <DialogContent>
            <Alert severity="success">Your booking confirmation has been sent to {guestDetails.email}.</Alert>
            <Typography sx={{ mt: 2 }}>Booking ID: <strong>{bookingConfirmed?.bookingId}</strong></Typography>
            <Typography>Guest: <strong>{bookingConfirmed?.name}</strong></Typography>
            <Typography>Hotel: {bookingConfirmed?.name}, {bookingConfirmed?.city}</Typography>
            <Typography>Check-in: {formatDate(bookingConfirmed?.checkIn)}</Typography>
            <Typography>Check-out: {formatDate(bookingConfirmed?.checkOut)}</Typography>
            <Typography>Rooms: {bookingConfirmed?.rooms}, Guests: {bookingConfirmed?.guests}</Typography>
            {bookingConfirmed?.requests && <Typography>Special Requests: {bookingConfirmed.requests}</Typography>}
          </DialogContent>
          <DialogActions><Button onClick={resetBookingFlow} variant="contained">Close</Button></DialogActions>
        </Dialog>
      </LocalizationProvider>
    </ThemeProvider>
  );
}
