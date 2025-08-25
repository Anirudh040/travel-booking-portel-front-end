import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

// MUI Core Components
import {
  Container, Paper, Box, Typography, TextField, Button, Avatar,
  CssBaseline, Alert, CircularProgress, Link
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const theme = createTheme();

export default function Login() {
  // --- All of your original logic is preserved ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  // A new state to simulate a network request
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Simple hardcoded auth for demo
      if (email === 'admin@tbp.com' && password === 'admin123') {
        localStorage.setItem('role', 'ADMIN');
        navigate('/admin');
      } else if (email === 'user@tbp.com' && password === 'user123') {
        localStorage.setItem('role', 'USER');
        navigate('/user/dashboard');
      } else {
        setError('Invalid email or password.');
      }
      setLoading(false);
    }, 1000);
  };
  // --- End of original logic ---

  return (
    <ThemeProvider theme={theme}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Paper
          elevation={6}
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: 4,
            borderRadius: '12px'
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign In
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
            <Box textAlign="center">
              <Link component={RouterLink} to="/register" variant="body2">
                {"Don't have an account? Sign Up"}
              </Link>
            </Box>
          </Box>
        </Paper>
        <Paper elevation={2} sx={{ mt: 4, p: 2, borderRadius: '12px', bgcolor: '#f5f5f5' }}>
          <Typography variant="body1" fontWeight="bold">Demo Accounts:</Typography>
          <Typography variant="body2" component="ul" sx={{ pl: 2, m: 0 }}>
            <li>Admin: <b>admin@tbp.com</b> / <b>admin123</b></li>
            <li>User: <b>user@tbp.com</b> / <b>user123</b></li>
          </Typography>
        </Paper>
      </Container>
    </ThemeProvider>
  );
}