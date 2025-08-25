import React from "react";
import { useNavigate } from "react-router-dom";

// MUI Core Components
import {
  Box,
  Typography,
  Button,
  Container,
  CssBaseline,
  Stack,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// MUI Icons
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import HotelIcon from "@mui/icons-material/Hotel";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
  },
});

export default function Home() {
  const navigate = useNavigate();

  // Function to check login before navigation
  const handleNavigation = (path) => {
    const isAuthenticated = localStorage.getItem("token"); // change this if using context
    if (isAuthenticated) {
      navigate(path);
    } else {
      navigate("/login"); // redirect to login if not authenticated
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          height: "calc(100vh - 64px)", // Adjust height to account for a 64px navbar
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textShadow: "0 2px 4px rgba(0,0,0,0.5)",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.6)", // Darken the image for text readability
            zIndex: -1,
          },
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography
            component="h1"
            variant="h2"
            fontWeight="bold"
            gutterBottom
          >
            Your Journey Begins Here
          </Typography>
          <Typography variant="h5" color="inherit" paragraph>
            Discover and book flights, hotels, and tours at the best prices.
            Adventure awaits.
          </Typography>
          <Stack
            sx={{ pt: 4 }}
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              onClick={() => handleNavigation("/flights")}
              variant="contained"
              size="large"
              startIcon={<FlightTakeoffIcon />}
              sx={{ py: 1.5, px: 4, fontSize: "1rem" }}
            >
              Search Flights
            </Button>
            <Button
              onClick={() => handleNavigation("/hotels")}
              variant="outlined"
              size="large"
              startIcon={<HotelIcon />}
              sx={{
                py: 1.5,
                px: 4,
                fontSize: "1rem",
                color: "white",
                borderColor: "white",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderColor: "white",
                },
              }}
            >
              Search Hotels
            </Button>
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
