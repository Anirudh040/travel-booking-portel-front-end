import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// MUI Components for styling
import { AppBar, Toolbar, Typography, Button, Box, Menu, MenuItem, IconButton } from '@mui/material';

// MUI Icons for a better UI
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

export default function Navbar() {
  // --- All of your original logic is preserved ---
  const role = localStorage.getItem('role'); // "USER" | "ADMIN" | null
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('role');
    navigate('/login');
  };
  // --- End of original logic ---

  // State for the admin dropdown menu
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // Consistent styling for nav buttons
  const navButtonStyle = {
    color: 'white',
    mx: 1, // Add horizontal margin
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#2d3748' }}>
      <Toolbar>
        {/* Home Button with Icon */}
        <Button component={Link} to="/" sx={navButtonStyle} startIcon={<HomeIcon />}>
          Home
        </Button>

        {/* This Box will push subsequent items to the right */}
        <Box sx={{ flexGrow: 1 }} />

        {/* --- All conditional rendering is preserved --- */}

        {/* Not logged in */}
        {!role && (
          <>
            <Button component={Link} to="/login" sx={navButtonStyle}>Login</Button>
            <Button component={Link} to="/register" sx={navButtonStyle}>Register</Button>
          </>
        )}

        {/* User */}
        {role === 'USER' && (
          <>
            <Button component={Link} to="/user/dashboard" sx={navButtonStyle}>User Dashboard</Button>
            <Button component={Link} to="/flights" sx={navButtonStyle}>Search Flights</Button>
            <Button component={Link} to="/hotels" sx={navButtonStyle}>Search Hotels</Button>
          </>
        )}

        {/* Admin */}
        {role === 'ADMIN' && (
          <>
            <Button component={Link} to="/admin" sx={navButtonStyle}>Dashboard</Button>
            <Button component={Link} to="/admin/bookings" sx={navButtonStyle}>Manage Bookings</Button>
            <Button component={Link} to="/admin/users" sx={navButtonStyle}>Manage Users</Button>
            
            {/* Dropdown Menu for other admin links to reduce clutter */}
            <Button
              sx={navButtonStyle}
              onClick={handleMenuClick}
              endIcon={<ArrowDropDownIcon />}
            >
              More
            </Button>
            <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
              <MenuItem component={Link} to="/admin/flights" onClick={handleMenuClose}>Manage Flights</MenuItem>
              <MenuItem component={Link} to="/admin/hotels" onClick={handleMenuClose}>Manage Hotels</MenuItem>
              <MenuItem component={Link} to="/admin/payments" onClick={handleMenuClose}>Payment Reports</MenuItem>
              <MenuItem component={Link} to="/admin/discounts" onClick={handleMenuClose}>Discounts</MenuItem>
              <MenuItem component={Link} to="/admin/support" onClick={handleMenuClose}>Customer Support</MenuItem>
              <MenuItem component={Link} to="/admin/settings" onClick={handleMenuClose}>System Settings</MenuItem>
              <MenuItem component={Link} to="/admin/logs" onClick={handleMenuClose}>Audit Logs</MenuItem>
              <MenuItem component={Link} to="/admin/analytics" onClick={handleMenuClose}>Analytics</MenuItem>
            </Menu>
          </>
        )}

        {/* Logout Button (only shows when a user is logged in) */}
        {role && (
          <Button
            variant="outlined"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{ color: 'white', borderColor: 'rgba(255, 255, 255, 0.5)', '&:hover': { borderColor: 'white' }, ml: 2 }}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}