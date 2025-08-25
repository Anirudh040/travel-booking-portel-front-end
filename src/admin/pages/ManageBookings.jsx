// src/components/ManageBookings.js
import React, { useState, useEffect, useMemo } from 'react';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Toolbar, TextField, InputAdornment, Chip, Menu, MenuItem, IconButton, Button // FIXED: Added 'Button' to this line
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import FlightIcon from '@mui/icons-material/Flight';
import HotelIcon from '@mui/icons-material/Hotel';
import EventIcon from '@mui/icons-material/Event';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FilterListIcon from '@mui/icons-material/FilterList';

// --- MOCK DATA (Simulating bookings from a database) ---
const initialBookings = [
  { id: 'BK-0512', customer: { name: 'Priya Sharma' }, type: 'Flight', service: 'Flight to SFO', date: '2025-09-20', amount: 37350, status: 'Confirmed' },
  { id: 'BK-0511', customer: { name: 'Rohan Verma' }, type: 'Hotel', service: 'Hotel in Paris', date: '2025-09-19', amount: 68060, status: 'Confirmed' },
  { id: 'BK-0510', customer: { name: 'Anjali Singh' }, type: 'Tour', service: 'Tour Package', date: '2025-09-19', amount: 124500, status: 'Pending' },
  { id: 'BK-0509', customer: { name: 'Amit Kumar' }, type: 'Flight', service: 'Flight to LHR', date: '2025-09-18', amount: 60590, status: 'Confirmed' },
  { id: 'BK-0508', customer: { name: 'Sneha Patil' }, type: 'Hotel', service: 'Hotel in Tokyo', date: '2025-08-17', amount: 49800, status: 'Cancelled' },
  { id: 'BK-0507', customer: { name: 'Vikram Rathod' }, type: 'Flight', service: 'Flight to DEL', date: '2025-09-15', amount: 8500, status: 'Pending' },
  { id: 'BK-0506', customer: { name: 'Nisha Gupta' }, type: 'Tour', service: 'Golden Triangle Tour', date: '2025-10-01', amount: 75000, status: 'Confirmed' },
];

// A custom theme
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    background: { default: '#f4f6f8' },
  },
});

export default function ManageBookings() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for menus
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuTarget, setMenuTarget] = useState(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    setTimeout(() => {
      setBookings(initialBookings);
      setLoading(false);
    }, 1200);
  }, []);

  const handleActionClick = (event, booking) => {
    setAnchorEl(event.currentTarget);
    setMenuTarget(booking);
  };
  const handleActionClose = () => {
    setAnchorEl(null);
    setMenuTarget(null);
  };

  const handleFilterClick = (event) => setFilterAnchorEl(event.currentTarget);
  const handleFilterClose = () => setFilterAnchorEl(null);

  const handleStatusChange = (status) => {
    const updatedBookings = bookings.map(b => 
      b.id === menuTarget.id ? { ...b, status } : b
    );
    setBookings(updatedBookings);
    handleActionClose();
  };

  const filteredBookings = useMemo(() => {
    return bookings
      .filter(b => statusFilter === 'All' || b.status === statusFilter)
      .filter(b => 
        b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.service.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [bookings, searchTerm, statusFilter]);

  const getStatusChip = (status) => {
    const colorMap = { Confirmed: 'success', Pending: 'warning', Cancelled: 'error' };
    return <Chip label={status} color={colorMap[status]} size="small" sx={{ fontWeight: 'bold' }} />;
  };

  const getBookingIcon = (type) => {
    const iconMap = { Flight: <FlightIcon />, Hotel: <HotelIcon />, Tour: <EventIcon /> };
    return iconMap[type] || null;
  };

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
          <CircularProgress />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Typography variant="h4" gutterBottom fontWeight="bold">Manage Bookings</Typography>
        <Paper elevation={3} sx={{ borderRadius: '12px' }}>
          <Toolbar sx={{ p: 2, display: 'flex', justifyContent: 'space-between' }}>
            <TextField
              variant="outlined"
              size="small"
              placeholder="Search by ID, Customer, Service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ width: '40%' }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
              }}
            />
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={handleFilterClick}
            >
              Filter by Status: {statusFilter}
            </Button>
            <Menu anchorEl={filterAnchorEl} open={Boolean(filterAnchorEl)} onClose={handleFilterClose}>
              {['All', 'Confirmed', 'Pending', 'Cancelled'].map(status => (
                <MenuItem key={status} onClick={() => { setStatusFilter(status); handleFilterClose(); }}>{status}</MenuItem>
              ))}
            </Menu>
          </Toolbar>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Booking ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Service Details</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredBookings.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((booking) => (
                  <TableRow key={booking.id} hover>
                    <TableCell sx={{ fontWeight: 'bold' }}>{booking.id}</TableCell>
                    <TableCell>{booking.customer.name}</TableCell>
                    <TableCell><Box sx={{ display: 'flex', alignItems: 'center' }}>{getBookingIcon(booking.type)} <Typography sx={{ ml: 1 }}>{booking.type}</Typography></Box></TableCell>
                    <TableCell>{booking.service}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell>₹{booking.amount.toLocaleString('en-IN')}</TableCell>
                    <TableCell align="center">{getStatusChip(booking.status)}</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={(e) => handleActionClick(e, booking)}><MoreVertIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredBookings.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          />
        </Paper>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleActionClose}>
          <MenuItem onClick={handleActionClose}><VisibilityIcon fontSize="small" sx={{ mr: 1.5 }} /> View Details</MenuItem>
          {menuTarget?.status === 'Pending' && (
            <MenuItem onClick={() => handleStatusChange('Confirmed')} sx={{ color: 'success.main' }}><CheckCircleIcon fontSize="small" sx={{ mr: 1.5 }} /> Approve</MenuItem>
          )}
          {menuTarget?.status !== 'Cancelled' && (
            <MenuItem onClick={() => handleStatusChange('Cancelled')} sx={{ color: 'error.main' }}><CancelIcon fontSize="small" sx={{ mr: 1.5 }} /> Cancel</MenuItem>
          )}
        </Menu>
      </Box>
    </ThemeProvider>
  );
}