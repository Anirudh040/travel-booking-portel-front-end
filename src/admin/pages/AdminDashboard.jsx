// src/components/AdminDashboard.js
import React, { useState, useEffect } from 'react';

// MUI Components for a polished layout and styling
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  CssBaseline, 
  Chip, 
  CircularProgress, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  IconButton,
  Alert
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons for a richer UI
import PeopleIcon from '@mui/icons-material/People';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import RefreshIcon from '@mui/icons-material/Refresh';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

// Recharts for beautiful data visualization
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// --- MOCK DATA (This would come from an API in a real app) ---
const initialKpiData = {
  totalRevenue: { value: 92450, change: 12.5 },
  totalBookings: { value: 1350, change: 8.2 },
  newUsers: { value: 85, change: -2.1 },
  pendingApprovals: { value: 4, change: 0 },
};

const chartData = [
  { name: 'Jan', bookings: 65, revenue: 6500 },
  { name: 'Feb', bookings: 59, revenue: 5900 },
  { name: 'Mar', bookings: 80, revenue: 9000 },
  { name: 'Apr', bookings: 81, revenue: 9100 },
  { name: 'May', bookings: 56, revenue: 5600 },
  { name: 'Jun', bookings: 95, revenue: 10500 },
  { name: 'Jul', bookings: 110, revenue: 12000 },
];

const recentBookings = [
  { id: 'BK-0512', customer: { name: 'John Doe', avatar: 'JD' }, service: 'Flight to SFO', date: '2025-08-20', amount: 37350, status: 'Completed' },
  { id: 'BK-0511', customer: { name: 'Jane Smith', avatar: 'JS' }, service: 'Hotel in Paris', date: '2025-08-19', amount: 68060, status: 'Completed' },
  { id: 'BK-0510', customer: { name: 'Mike Johnson', avatar: 'MJ' }, service: 'Tour Package', date: '2025-08-19', amount: 124500, status: 'Pending' },
  { id: 'BK-0509', customer: { name: 'Emily Williams', avatar: 'EW' }, service: 'Flight to LHR', date: '2025-08-18', amount: 60590, status: 'Completed' },
  { id: 'BK-0508', customer: { name: 'Chris Brown', avatar: 'CB' }, service: 'Hotel in Tokyo', date: '2025-08-17', amount: 49800, status: 'Cancelled' },
];

// A custom theme to provide a consistent, professional color palette
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
    success: { main: '#2e7d32' },
    warning: { main: '#ed6c02' },
    error: { main: '#d32f2f' },
    background: {
      default: '#f4f6f8',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});

// A styled component for our KPI cards
const KpiCard = ({ title, value, change, icon, color }) => (
  <Paper 
    elevation={3}
    sx={{ 
      p: 2.5, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      borderRadius: '12px',
      transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
      '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 20px rgba(0,0,0,0.12)'
      }
    }}
  >
    <Box>
      <Typography color="text.secondary" gutterBottom>{title}</Typography>
      <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
        {value}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', color: change >= 0 ? 'success.main' : 'error.main' }}>
        <ArrowUpwardIcon sx={{ fontSize: 16, transform: change < 0 ? 'rotate(180deg)' : 'none' }} />
        <Typography variant="body2" sx={{ ml: 0.5 }}>{Math.abs(change)}% This month</Typography>
      </Box>
    </Box>
    <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
      {icon}
    </Avatar>
  </Paper>
);

export default function AdminDashboard() {
  // State to manage the loading simulation
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  // Simulate fetching data from a backend API when the component mounts
  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      setTimeout(() => {
        setData({
          kpi: initialKpiData,
          chart: chartData,
          bookings: recentBookings,
        });
        setLoading(false);
      }, 1500); // 1.5-second delay to simulate network request
    };
    fetchData();
  }, []);

  // Handler for the refresh button
  const handleRefresh = () => {
    // This would re-trigger the API call in a real app
    setData(null); // Clear current data
    setLoading(true);
    setTimeout(() => {
      setData({
        kpi: initialKpiData,
        chart: chartData,
        bookings: recentBookings,
      });
      setLoading(false);
    }, 1000);
  };

  // A helper function to format currency
  const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  
  // A helper function to determine chip color based on status
  const getStatusChip = (status) => {
    const colorMap = {
      Completed: 'success',
      Pending: 'warning',
      Cancelled: 'error',
    };
    return <Chip label={status} color={colorMap[status] || 'default'} size="small" sx={{ fontWeight: 'bold' }} />;
  };

  // Display a loading spinner while data is being "fetched"
  if (loading || !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading Dashboard Data...</Typography>
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1, p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        
        {/* --- HEADER SECTION --- */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4">Welcome Back, Admin!</Typography>
            <Typography color="text.secondary">Here's a snapshot of your portal's performance.</Typography>
          </Box>
          <IconButton onClick={handleRefresh} color="primary">
            <RefreshIcon />
          </IconButton>
        </Box>

        {/* --- KPI CARDS GRID --- */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard title="Total Revenue" value={formatCurrency(data.kpi.totalRevenue.value)} change={data.kpi.totalRevenue.change} icon={<MonetizationOnIcon />} color="#2e7d32" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard title="Total Bookings" value={data.kpi.totalBookings.value.toLocaleString()} change={data.kpi.totalBookings.change} icon={<BookOnlineIcon />} color="#ed6c02" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard title="New Users" value={data.kpi.newUsers.value} change={data.kpi.newUsers.change} icon={<PeopleIcon />} color="#1976d2" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard title="Pending Approvals" value={data.kpi.pendingApprovals.value} change={data.kpi.pendingApprovals.change} icon={<HourglassTopIcon />} color="#d32f2f" />
          </Grid>
        </Grid>

        {/* --- CHARTS & TABLES GRID --- */}
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 2, height: '100%', borderRadius: '12px' }} elevation={3}>
              <Typography variant="h6" gutterBottom>Monthly Revenue & Bookings</Typography>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data.chart}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="revenue" stroke="#82ca9d" fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="bookings" stroke="#8884d8" fillOpacity={1} fill="url(#colorBookings)" />
                </AreaChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        
          <Grid item xs={12} lg={4}>
            <Paper sx={{ p: 2, height: '100%', borderRadius: '12px' }} elevation={3}>
              <Typography variant="h6" gutterBottom>Recent Bookings</Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Customer</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.bookings.map((booking) => (
                      <TableRow key={booking.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, mr: 1.5, fontSize: '0.875rem' }}>{booking.customer.avatar}</Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight="bold">{booking.customer.name}</Typography>
                              <Typography variant="caption" color="text.secondary">{booking.id}</Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>{formatCurrency(booking.amount)}</TableCell>
                        <TableCell>{getStatusChip(booking.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </ThemeProvider>
  );
}