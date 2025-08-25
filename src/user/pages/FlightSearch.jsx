import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  Box, Paper, Typography, CssBaseline, Button, Grid, TextField, IconButton,
  Card, CardContent, Divider, Chip, CircularProgress, Stack, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, MenuItem, ToggleButtonGroup, ToggleButton,
  Select, InputLabel, FormControl
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";

// Icons
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// ---- MOCK DATA ----
const cities = [
  { code: "DEL", name: "Delhi (DEL)" },
  { code: "BOM", name: "Mumbai (BOM)" },
  { code: "CCU", name: "Kolkata (CCU)" },
  { code: "BLR", name: "Bengaluru (BLR)" },
  { code: "MAA", name: "Chennai (MAA)" },
  { code: "DXB", name: "Dubai (DXB)" },
  { code: "LHR", name: "London Heathrow (LHR)" }
];

const mockFlightResults = [
  { id: "FL-6E204", airline: "IndiGo", departureTime: "08:30", arrivalTime: "10:45", duration: "2h 15m", stops: "Non-Stop", price: 5400 },
  { id: "FL-AI806", airline: "Air India", departureTime: "09:15", arrivalTime: "11:30", duration: "2h 15m", stops: "Non-Stop", price: 6200 },
  { id: "FL-UK992", airline: "Vistara", departureTime: "10:00", arrivalTime: "12:15", duration: "2h 15m", stops: "Non-Stop", price: 7100 }
];

const theme = createTheme({
  palette: {
    primary: { main: "#0288d1" },
    background: { default: "#f4f6f8" }
  }
});

export default function FlightSearch() {
  const [tripType, setTripType] = useState("oneway");
  const [from, setFrom] = useState("DEL");
  const [to, setTo] = useState("BOM");
  const [departureDate, setDepartureDate] = useState(new Date("2025-08-22"));
  const [returnDate, setReturnDate] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [classType, setClassType] = useState("Economy");

  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengerDetails, setPassengerDetails] = useState([{ name: "", email: "" }]);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [passengerModalOpen, setPassengerModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  // ---- Handlers ----
  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = () => {
    setSearching(true);
    setHasSearched(true);
    setTimeout(() => {
      // inject correct from/to dynamically
      const updatedResults = mockFlightResults.map(f => ({
        ...f,
        from,
        to
      }));
      setResults(updatedResults);
      setSearching(false);
    }, 1500);
  };

  const handleBookNowClick = (flight) => {
    setSelectedFlight(flight);
    setPassengerModalOpen(true);

    // Reset passenger list to number of travelers
    const totalPassengers = adults + children + infants;
    setPassengerDetails(
      Array(totalPassengers).fill().map(() => ({ name: "", email: "" }))
    );
  };

  const handlePassengerDetailsSubmit = (e) => {
    e.preventDefault();
    setPassengerModalOpen(false);
    setPaymentModalOpen(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setProcessingPayment(true);
    setTimeout(() => {
      const bookingId = `BK-${uuidv4().slice(0, 8).toUpperCase()}`;
      setBookingConfirmed({
        ...selectedFlight,
        passengers: passengerDetails,
        bookingId
      });
      setProcessingPayment(false);
      setPaymentModalOpen(false);
    }, 2000);
  };

  const resetBookingFlow = () => {
    setSelectedFlight(null);
    setBookingConfirmed(null);
    setPassengerDetails([{ name: "", email: "" }]);
  };

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Box sx={{ p: 3, bgcolor: "background.default" }}>
          <CssBaseline />
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Flight Booking
          </Typography>

          {/* Search Form */}
          <Paper elevation={3} sx={{ p: 3, borderRadius: "16px", mb: 4 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12}>
                <ToggleButtonGroup
                  value={tripType}
                  exclusive
                  onChange={(e, val) => val && setTripType(val)}
                  sx={{ mb: 2 }}
                >
                  <ToggleButton value="oneway">One Way</ToggleButton>
                  <ToggleButton value="round">Round Trip</ToggleButton>
                </ToggleButtonGroup>
              </Grid>

              {/* From City */}
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>From</InputLabel>
                  <Select value={from} label="From" onChange={(e) => setFrom(e.target.value)}>
                    {cities.map((c) => (
                      <MenuItem key={c.code} value={c.code}>{c.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Swap */}
              <Grid item xs={12} md={"auto"}>
                <IconButton onClick={handleSwap} color="primary" sx={{ border: "1px solid", borderColor: "divider" }}>
                  <SwapHorizIcon />
                </IconButton>
              </Grid>

              {/* To City */}
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>To</InputLabel>
                  <Select value={to} label="To" onChange={(e) => setTo(e.target.value)}>
                    {cities.map((c) => (
                      <MenuItem key={c.code} value={c.code}>{c.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Departure */}
              <Grid item xs={12} md={3}>
                <DatePicker
                  label="Departure"
                  value={departureDate}
                  onChange={(newValue) => setDepartureDate(newValue)}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </Grid>

              {/* Return Date */}
              {tripType === "round" && (
                <Grid item xs={12} md={3}>
                  <DatePicker
                    label="Return"
                    value={returnDate}
                    onChange={(newValue) => setReturnDate(newValue)}
                    renderInput={(params) => <TextField {...params} fullWidth />}
                  />
                </Grid>
              )}

              {/* Passengers */}
              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Adults</InputLabel>
                  <Select value={adults} onChange={(e) => setAdults(e.target.value)}>
                    {[1,2,3,4,5].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Children</InputLabel>
                  <Select value={children} onChange={(e) => setChildren(e.target.value)}>
                    {[0,1,2,3].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Infants</InputLabel>
                  <Select value={infants} onChange={(e) => setInfants(e.target.value)}>
                    {[0,1,2].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>

              {/* Class */}
              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Class</InputLabel>
                  <Select value={classType} onChange={(e) => setClassType(e.target.value)}>
                    {["Economy", "Premium Economy", "Business", "First Class"].map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>

              {/* Search Button */}
              <Grid item xs={12} md={2}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={handleSearch}
                  startIcon={<SearchIcon />}
                  sx={{ height: "56px" }}
                >
                  Search
                </Button>
              </Grid>
            </Grid>
          </Paper>

          {/* Search Results */}
          <Box>
            {searching ? (
              <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Stack spacing={2}>
                {results.length > 0 && <Typography variant="h5" fontWeight="600">Available Flights</Typography>}
                {results.map((flight) => (
                  <Card key={flight.id} elevation={2} sx={{ borderRadius: "12px" }}>
                    <CardContent>
                      <Grid container alignItems="center" spacing={2}>
                        <Grid item xs={12} md={2}><Typography fontWeight="bold">{flight.airline}</Typography></Grid>
                        <Grid item xs={6} md={2}><Typography variant="h6">{flight.departureTime}</Typography><Typography variant="body2" color="text.secondary">{flight.from}</Typography></Grid>
                        <Grid item xs={6} md={2} textAlign="center"><Typography variant="body2">{flight.duration}</Typography><Divider><Chip label={flight.stops} size="small" /></Divider></Grid>
                        <Grid item xs={6} md={2}><Typography variant="h6">{flight.arrivalTime}</Typography><Typography variant="body2" color="text.secondary">{flight.to}</Typography></Grid>
                        <Grid item xs={6} md={2} textAlign="right"><Typography variant="h5" fontWeight="bold">₹{flight.price.toLocaleString("en-IN")}</Typography></Grid>
                        <Grid item xs={12} md={2}>
                          <Button variant="contained" fullWidth onClick={() => handleBookNowClick(flight)}>
                            Book Now
                          </Button>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Box>
        </Box>

        {/* Passenger Details Dialog */}
        <Dialog open={passengerModalOpen} onClose={() => setPassengerModalOpen(false)} component="form" onSubmit={handlePassengerDetailsSubmit}>
          <DialogTitle>Enter Passenger Details</DialogTitle>
          <DialogContent>
            {passengerDetails.map((p, idx) => (
              <Box key={idx} sx={{ mb: 2 }}>
                <Typography variant="subtitle1">Passenger {idx + 1}</Typography>
                <TextField fullWidth margin="dense" label="Full Name" required value={p.name} onChange={(e) => {
                  const updated = [...passengerDetails];
                  updated[idx].name = e.target.value;
                  setPassengerDetails(updated);
                }} />
                <TextField fullWidth margin="dense" label="Email" required value={p.email} onChange={(e) => {
                  const updated = [...passengerDetails];
                  updated[idx].email = e.target.value;
                  setPassengerDetails(updated);
                }} />
              </Box>
            ))}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPassengerModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Proceed to Payment</Button>
          </DialogActions>
        </Dialog>

        {/* Payment Dialog */}
        <Dialog open={paymentModalOpen} onClose={() => setPaymentModalOpen(false)} component="form" onSubmit={handlePaymentSubmit}>
          <DialogTitle>Complete Payment</DialogTitle>
          <DialogContent>
            <Typography variant="h6" gutterBottom>Amount: ₹{selectedFlight?.price.toLocaleString("en-IN")}</Typography>
            <TextField required margin="dense" label="Card Number" placeholder="xxxx xxxx xxxx xxxx" fullWidth />
            <Grid container spacing={2}>
              <Grid item xs={6}><TextField required margin="dense" label="Expiry (MM/YY)" placeholder="MM/YY" fullWidth /></Grid>
              <Grid item xs={6}><TextField required margin="dense" label="CVV" placeholder="123" fullWidth /></Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPaymentModalOpen(false)} disabled={processingPayment}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={processingPayment}>
              {processingPayment ? <CircularProgress size={24} color="inherit" /> : `Pay ₹${selectedFlight?.price.toLocaleString("en-IN")}`}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Booking Confirmation */}
        <Dialog open={!!bookingConfirmed} onClose={resetBookingFlow}>
          <DialogTitle sx={{ display: "flex", alignItems: "center" }}>
            <CheckCircleIcon color="success" sx={{ mr: 1 }} /> Booking Confirmed
          </DialogTitle>
          <DialogContent>
            <Alert severity="success">Your e-ticket has been sent!</Alert>
            <Typography sx={{ mt: 2 }}>Booking ID: <strong>{bookingConfirmed?.bookingId}</strong></Typography>
            {bookingConfirmed?.passengers.map((p, idx) => (
              <Typography key={idx}>Passenger {idx+1}: {p.name} ({p.email})</Typography>
            ))}
            <Typography sx={{ mt: 1 }}>Flight: {bookingConfirmed?.airline} {bookingConfirmed?.id} ({bookingConfirmed?.from} → {bookingConfirmed?.to})</Typography>
          </DialogContent>
          <DialogActions><Button onClick={resetBookingFlow} variant="contained">Close</Button></DialogActions>
        </Dialog>
      </LocalizationProvider>
    </ThemeProvider>
  );
}
