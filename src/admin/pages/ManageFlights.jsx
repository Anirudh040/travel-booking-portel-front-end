// src/components/ManageFlights.js
import React, { useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Toolbar, TextField, InputAdornment, Chip, IconButton, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, FormControl, InputLabel, Select // FIXED: Added Grid and other missing form components here
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';

// --- MOCK DATA (Simulating flights from a database) ---
const initialFlights = [
  { id: 'FL-6E204', airline: 'IndiGo', from: 'DEL', to: 'BOM', departure: '2025-08-22 08:30', arrival: '2025-08-22 10:45', price: 5400, status: 'On Time' },
  { id: 'FL-AI806', airline: 'Air India', from: 'BLR', to: 'DEL', departure: '2025-08-22 09:15', arrival: '2025-08-22 11:50', price: 6200, status: 'On Time' },
  { id: 'FL-UK992', airline: 'Vistara', from: 'BOM', to: 'CCU', departure: '2025-08-22 10:00', arrival: '2025-08-22 12:30', price: 7100, status: 'Delayed' },
  { id: 'FL-SG871', airline: 'SpiceJet', from: 'HYD', to: 'MAA', departure: '2025-08-21 14:00', arrival: '2025-08-21 15:15', price: 4800, status: 'Cancelled' },
  { id: 'FL-AI505', airline: 'Air India', from: 'DEL', to: 'BLR', departure: '2025-08-22 11:30', arrival: '2025-08-22 14:00', price: 6150, status: 'On Time' },
];

// A custom theme
const theme = createTheme({
  palette: {
    primary: { main: '#0288d1' }, // A sky blue
    secondary: { main: '#f57c00' },
    background: { default: '#f4f6f8' },
  },
});

export default function ManageFlights() {
  const [loading, setLoading] = useState(true);
  const [flights, setFlights] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentFlight, setCurrentFlight] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setFlights(initialFlights);
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleOpenModal = (mode, flight = null) => {
    setModalMode(mode);
    setCurrentFlight(mode === 'add' ? { id: '', airline: '', from: '', to: '', departure: '', arrival: '', price: '', status: 'On Time' } : { ...flight });
    setOpenModal(true);
  };
  const handleCloseModal = () => setOpenModal(false);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentFlight(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveFlight = () => {
    if (modalMode === 'add') {
      const newFlight = { ...currentFlight, id: `FL-${currentFlight.id}` };
      setFlights(prev => [newFlight, ...prev]);
    } else {
      setFlights(prev => prev.map(f => f.id === currentFlight.id ? currentFlight : f));
    }
    handleCloseModal();
  };
  
  const handleDeleteFlight = (flightId) => {
    setFlights(prev => prev.filter(f => f.id !== flightId));
  };
  
  const filteredFlights = useMemo(() => {
    return flights.filter(f =>
      f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.airline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.to.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [flights, searchTerm]);

  const getStatusChip = (status) => {
    const colorMap = { 'On Time': 'success', 'Delayed': 'warning', 'Cancelled': 'error' };
    return <Chip label={status} color={colorMap[status]} size="small" sx={{ fontWeight: 'bold' }} />;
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">Manage Flights</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal('add')}>
            Add New Flight
          </Button>
        </Box>
        <Paper elevation={3} sx={{ borderRadius: '12px' }}>
          <Toolbar sx={{ p: 2 }}>
            <TextField
              variant="outlined" size="small" placeholder="Search by Flight ID, Airline, Route..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} sx={{ width: '50%' }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
            />
          </Toolbar>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Flight ID</TableCell>
                  <TableCell>Airline</TableCell>
                  <TableCell>Route</TableCell>
                  <TableCell>Departure</TableCell>
                  <TableCell>Arrival</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredFlights.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((flight) => (
                  <TableRow key={flight.id} hover>
                    <TableCell sx={{ fontWeight: 'bold' }}>{flight.id}</TableCell>
                    <TableCell>{flight.airline}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <FlightTakeoffIcon fontSize="small" color="action" />
                        <Typography fontWeight="bold">{flight.from}</Typography>
                        <ConnectingAirportsIcon fontSize="small" color="primary" />
                        <Typography fontWeight="bold">{flight.to}</Typography>
                        <FlightLandIcon fontSize="small" color="action" />
                      </Box>
                    </TableCell>
                    <TableCell>{new Date(flight.departure).toLocaleString('en-IN')}</TableCell>
                    <TableCell>{new Date(flight.arrival).toLocaleString('en-IN')}</TableCell>
                    <TableCell>₹{Number(flight.price).toLocaleString('en-IN')}</TableCell>
                    <TableCell align="center">{getStatusChip(flight.status)}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" color="primary" onClick={() => handleOpenModal('edit', flight)}><EditIcon /></IconButton>
                      <IconButton size="small" color="error" onClick={() => handleDeleteFlight(flight.id)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredFlights.length}
            rowsPerPage={rowsPerPage} page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          />
        </Paper>
        
        {/* --- ADD/EDIT FLIGHT MODAL --- */}
        <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
          <DialogTitle fontWeight="bold">{modalMode === 'add' ? 'Add New Flight' : 'Edit Flight Details'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={6}><TextField name="id" label="Flight Number (e.g., 6E205)" defaultValue={currentFlight?.id.replace('FL-','')} onChange={handleInputChange} fullWidth disabled={modalMode === 'edit'} /></Grid>
              <Grid item xs={6}><TextField name="airline" label="Airline" defaultValue={currentFlight?.airline || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="from" label="From (Airport Code)" defaultValue={currentFlight?.from || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="to" label="To (Airport Code)" defaultValue={currentFlight?.to || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}><TextField name="departure" label="Departure Time" type="datetime-local" defaultValue={currentFlight?.departure || ''} onChange={handleInputChange} fullWidth InputLabelProps={{ shrink: true }} /></Grid>
              <Grid item xs={6}><TextField name="arrival" label="Arrival Time" type="datetime-local" defaultValue={currentFlight?.arrival || ''} onChange={handleInputChange} fullWidth InputLabelProps={{ shrink: true }} /></Grid>
              <Grid item xs={6}><TextField name="price" label="Price (₹)" type="number" defaultValue={currentFlight?.price || ''} onChange={handleInputChange} fullWidth /></Grid>
              <Grid item xs={6}>
                  <FormControl fullWidth>
                      <InputLabel>Status</InputLabel>
                      <Select name="status" defaultValue={currentFlight?.status || 'On Time'} label="Status" native onChange={handleInputChange}>
                          <option value="On Time">On Time</option>
                          <option value="Delayed">Delayed</option>
                          <option value="Cancelled">Cancelled</option>
                      </Select>
                  </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: '16px 24px' }}>
            <Button onClick={handleCloseModal}>Cancel</Button>
            <Button onClick={handleSaveFlight} variant="contained">{modalMode === 'add' ? 'Add Flight' : 'Save Changes'}</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}