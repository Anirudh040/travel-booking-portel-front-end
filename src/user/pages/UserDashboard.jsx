import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Paper,
  Typography,
  CssBaseline,
  Button,
  Grid,
  Chip,
  Tabs,
  Tab,
  Skeleton,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextareaAutosize,
  Divider,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// Icons
import FlightIcon from "@mui/icons-material/Flight";
import HotelIcon from "@mui/icons-material/Hotel";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import RateReviewIcon from "@mui/icons-material/RateReview";
import DownloadIcon from "@mui/icons-material/Download";
import CancelIcon from "@mui/icons-material/Cancel";
import SettingsIcon from "@mui/icons-material/Settings";

// Mock Data
const userBookings = [
  {
    id: "BK-0512",
    type: "Flight",
    details: { airline: "IndiGo", flightNo: "6E 204", from: "DEL", to: "BOM" },
    date: "2025-09-20",
    status: "Upcoming",
  },
  {
    id: "BK-0511",
    type: "Hotel",
    details: { name: "The Taj Mahal Palace", location: "Mumbai" },
    date: "2025-09-20",
    endDate: "2025-09-23",
    status: "Upcoming",
  },
  {
    id: "BK-0450",
    type: "Hotel",
    details: { name: "Trident Hotel", location: "Jaipur" },
    date: "2025-07-15",
    endDate: "2025-07-18",
    status: "Completed",
  },
  {
    id: "BK-0508",
    type: "Hotel",
    details: { name: "Hotel in Tokyo", location: "Tokyo" },
    date: "2025-08-17",
    status: "Cancelled",
  },
  {
    id: "BK-0490",
    type: "Flight",
    details: { airline: "Vistara", flightNo: "UK 992", from: "BOM", to: "CCU" },
    date: "2025-08-05",
    status: "Completed",
  },
];

// Theme
const theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
    background: { default: "#f4f6f8" },
  },
});

// Skeleton Loader
const BookingCardSkeleton = () => (
  <Grid item xs={12} md={6}>
    <Paper sx={{ p: 2, borderRadius: "12px" }}>
      <Skeleton variant="rectangular" height={120} />
    </Paper>
  </Grid>
);

export default function UserDashboard() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("Upcoming");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "success",
  });

  // Modals
  const [reviewDialog, setReviewDialog] = useState({
    open: false,
    booking: null,
  });
  const [invoiceDialog, setInvoiceDialog] = useState({
    open: false,
    booking: null,
  });
  const [manageDialog, setManageDialog] = useState({
    open: false,
    booking: null,
  });
  const [cancelDialog, setCancelDialog] = useState({
    open: false,
    booking: null,
    reason: "",
    details: "",
    confirmed: false,
  });
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setBookings(userBookings);
      setLoading(false);
    }, 1000);
  }, []);

  const handleTabChange = (event, newValue) => setTab(newValue);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const filteredBookings = useMemo(() => {
    let result = bookings.filter((b) => b.status === tab);

    if (search) {
      result = result.filter((b) => {
        const target =
          b.type === "Flight"
            ? `${b.details.airline} ${b.details.flightNo} ${b.details.from} ${b.details.to}`
            : `${b.details.name} ${b.details.location}`;
        return target.toLowerCase().includes(search.toLowerCase());
      });
    }

    if (sort === "oldest") {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return result;
  }, [bookings, tab, search, sort]);

  // ACTIONS
  const handleCancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: "Cancelled",
              cancelReason: cancelDialog.reason,
              cancelDetails: cancelDialog.details,
            }
          : b
      )
    );
    setSnackbar({
      open: true,
      message: `Booking ${id} cancelled. Reason: ${cancelDialog.reason}`,
      type: "info",
    });
    setCancelDialog({
      open: false,
      booking: null,
      reason: "",
      details: "",
      confirmed: false,
    });
  };

  const BookingDetails = ({ booking }) => (
    <Box>
      <Typography variant="h6" gutterBottom>
        {booking.type === "Flight" ? "Flight Details" : "Hotel Details"}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      {booking.type === "Flight" ? (
        <>
          <Typography>
            <b>Airline:</b> {booking.details.airline}
          </Typography>
          <Typography>
            <b>Flight No:</b> {booking.details.flightNo}
          </Typography>
          <Typography>
            <b>Route:</b> {booking.details.from} → {booking.details.to}
          </Typography>
          <Typography>
            <b>Date:</b> {formatDate(booking.date)}
          </Typography>
        </>
      ) : (
        <>
          <Typography>
            <b>Hotel:</b> {booking.details.name}
          </Typography>
          <Typography>
            <b>Location:</b> {booking.details.location}
          </Typography>
          <Typography>
            <b>Check-in:</b> {formatDate(booking.date)}
          </Typography>
          <Typography>
            <b>Check-out:</b> {formatDate(booking.endDate)}
          </Typography>
        </>
      )}
      <Typography sx={{ mt: 1 }}>
        <b>Booking ID:</b> {booking.id}
      </Typography>
      <Typography>
        <b>Status:</b> {booking.status}
      </Typography>
      {booking.status === "Cancelled" && booking.cancelReason && (
        <>
          <Typography sx={{ mt: 1 }}>
            <b>Cancelled Reason:</b> {booking.cancelReason}
          </Typography>
          {booking.cancelDetails && (
            <Typography>
              <b>Details:</b> {booking.cancelDetails}
            </Typography>
          )}
        </>
      )}
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: "background.default", minHeight: "100vh" }}>
        <CssBaseline />
        {/* HEADER */}
        <Box
          sx={{ mb: 4, display: "flex", justifyContent: "space-between" }}
        >
          <Typography variant="h4" fontWeight="bold">
            My Dashboard
          </Typography>
        </Box>

        {/* TABS + SEARCH */}
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            mb: 3,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Tabs value={tab} onChange={handleTabChange}>
            <Tab label="Upcoming" value="Upcoming" />
            <Tab label="Completed" value="Completed" />
            <Tab label="Cancelled" value="Cancelled" />
          </Tabs>
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              size="small"
              placeholder="Search bookings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <TextField
              select
              size="small"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <MenuItem value="newest">Newest first</MenuItem>
              <MenuItem value="oldest">Oldest first</MenuItem>
            </TextField>
          </Box>
        </Box>

        {/* BOOKING CARDS */}
        <Grid container spacing={3}>
          {loading ? (
            <>
              <BookingCardSkeleton />
              <BookingCardSkeleton />
            </>
          ) : filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <Grid item xs={12} md={6} key={booking.id}>
                <Paper
                  sx={{
                    p: 2.5,
                    borderRadius: "16px",
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Box sx={{ color: "primary.main" }}>
                    {booking.type === "Flight" ? (
                      <FlightIcon fontSize="large" />
                    ) : (
                      <HotelIcon fontSize="large" />
                    )}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {booking.type === "Flight"
                        ? `${booking.details.from} → ${booking.details.to}`
                        : booking.details.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {booking.type === "Flight"
                        ? `${booking.details.airline} - ${booking.details.flightNo}`
                        : booking.details.location}
                    </Typography>
                    <Chip
                      icon={<EventAvailableIcon />}
                      label={
                        booking.type === "Flight"
                          ? `Departing: ${formatDate(booking.date)}`
                          : `Check-in: ${formatDate(
                              booking.date
                            )} - ${formatDate(booking.endDate)}`
                      }
                      size="small"
                      color={
                        booking.status === "Upcoming" ? "primary" : "default"
                      }
                    />
                  </Box>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    {booking.status === "Upcoming" && (
                      <>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<SettingsIcon />}
                          onClick={() =>
                            setManageDialog({ open: true, booking })
                          }
                        >
                          Manage
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<CancelIcon />}
                          onClick={() =>
                            setCancelDialog({
                              open: true,
                              booking,
                              reason: "",
                              details: "",
                              confirmed: false,
                            })
                          }
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {booking.status === "Completed" && (
                      <>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<RateReviewIcon />}
                          onClick={() =>
                            setReviewDialog({ open: true, booking })
                          }
                        >
                          Review
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<DownloadIcon />}
                          onClick={() =>
                            setInvoiceDialog({ open: true, booking })
                          }
                        >
                          Invoice
                        </Button>
                      </>
                    )}
                  </Box>
                </Paper>
              </Grid>
            ))
          ) : (
            <Typography align="center" sx={{ mt: 4 }}>
              No {tab.toLowerCase()} bookings.
            </Typography>
          )}
        </Grid>

        {/* --- DIALOGS --- */}
        {/* Invoice */}
        <Dialog
          open={invoiceDialog.open}
          onClose={() => setInvoiceDialog({ open: false, booking: null })}
        >
          <DialogTitle>Invoice Details</DialogTitle>
          <DialogContent>
            {invoiceDialog.booking && (
              <BookingDetails booking={invoiceDialog.booking} />
            )}
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setInvoiceDialog({ open: false, booking: null })}
            >
              Close
            </Button>
            <Button variant="contained">Download PDF</Button>
          </DialogActions>
        </Dialog>

        {/* Manage */}
        <Dialog
          open={manageDialog.open}
          onClose={() => setManageDialog({ open: false, booking: null })}
        >
          <DialogTitle>Manage Booking</DialogTitle>
          <DialogContent>
            {manageDialog.booking && (
              <BookingDetails booking={manageDialog.booking} />
            )}
            <Divider sx={{ my: 2 }} />
            <Typography variant="body2">Available Actions:</Typography>
            <Button fullWidth sx={{ my: 1 }} variant="outlined">
              Change Dates
            </Button>
            <Button fullWidth sx={{ my: 1 }} variant="outlined">
              Upgrade Room/Seat
            </Button>
            <Button fullWidth sx={{ my: 1 }} variant="outlined">
              Add Extra Services
            </Button>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setManageDialog({ open: false, booking: null })}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* Cancel Confirmation */}
        <Dialog
          open={cancelDialog.open}
          onClose={() => setCancelDialog({ open: false, booking: null })}
        >
          <DialogTitle>Cancel Booking</DialogTitle>
          <DialogContent>
            <Typography sx={{ mb: 2 }}>
              You are about to cancel booking{" "}
              <b>{cancelDialog.booking?.id}</b>.
            </Typography>

            {/* Reason Selection */}
            <TextField
              select
              fullWidth
              label="Reason for cancellation"
              value={cancelDialog.reason}
              onChange={(e) =>
                setCancelDialog({ ...cancelDialog, reason: e.target.value })
              }
              sx={{ mb: 2 }}
            >
              <MenuItem value="Change of Plans">Change of Plans</MenuItem>
              <MenuItem value="Found Better Option">
                Found Better Option
              </MenuItem>
              <MenuItem value="Emergency">Emergency</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>

            {/* Optional Details */}
            <TextField
              fullWidth
              label="Additional details (optional)"
              multiline
              rows={3}
              value={cancelDialog.details}
              onChange={(e) =>
                setCancelDialog({ ...cancelDialog, details: e.target.value })
              }
              sx={{ mb: 2 }}
            />

            {/* Confirmation Checkbox */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <input
                type="checkbox"
                checked={cancelDialog.confirmed}
                onChange={(e) =>
                  setCancelDialog({
                    ...cancelDialog,
                    confirmed: e.target.checked,
                  })
                }
              />
              <Typography variant="body2">
                I confirm that I want to cancel this booking.
              </Typography>
            </Box>
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() =>
                setCancelDialog({ open: false, booking: null, reason: "", details: "", confirmed: false })
              }
            >
              No
            </Button>
            <Button
              color="error"
              variant="contained"
              disabled={!cancelDialog.reason || !cancelDialog.confirmed}
              onClick={() => handleCancelBooking(cancelDialog.booking.id)}
            >
              Yes, Cancel
            </Button>
          </DialogActions>
        </Dialog>

        {/* Review */}
        <Dialog
          open={reviewDialog.open}
          onClose={() => setReviewDialog({ open: false, booking: null })}
        >
          <DialogTitle>Leave a Review</DialogTitle>
          <DialogContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              {reviewDialog.booking?.id} -{" "}
              {reviewDialog.booking?.details?.name ||
                reviewDialog.booking?.details?.airline}
            </Typography>
            <TextareaAutosize
              minRows={4}
              style={{ width: "100%", padding: "8px" }}
              placeholder="Write your review here..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setReviewDialog({ open: false, booking: null })}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setSnackbar({
                  open: true,
                  message: `Review submitted for ${reviewDialog.booking.id}`,
                  type: "success",
                });
                setReviewDialog({ open: false, booking: null });
                setReviewText("");
              }}
              variant="contained"
            >
              Submit
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.type}>{snackbar.message}</Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}
