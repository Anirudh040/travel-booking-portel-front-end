import React, { useState, useEffect, useMemo } from 'react';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Toolbar, TextField, Chip, Grid
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CreditCardOffIcon from '@mui/icons-material/CreditCardOff';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CreditCardIcon from '@mui/icons-material/CreditCard';

// --- MOCK DATA ---
const initialTransactions = [
  { id: 'TRN-A1B2', date: '2025-08-21', customer: 'Priya Sharma', amount: 37350, method: 'Credit Card', status: 'Success' },
  { id: 'TRN-C3D4', date: '2025-08-21', customer: 'Rohan Verma', amount: 68060, method: 'Netbanking', status: 'Success' },
  { id: 'TRN-E5F6', date: '2025-08-20', customer: 'Anjali Singh', amount: 124500, method: 'UPI', status: 'Pending' },
  { id: 'TRN-G7H8', date: '2025-08-20', customer: 'Amit Kumar', amount: 60590, method: 'Credit Card', status: 'Success' },
  { id: 'TRN-I9J0', date: '2025-08-19', customer: 'Sneha Patil', amount: 49800, method: 'UPI', status: 'Refunded' },
  { id: 'TRN-K1L2', date: '2025-08-18', customer: 'Vikram Rathod', amount: 8500, method: 'Netbanking', status: 'Failed' },
];

const theme = createTheme({
  palette: {
    primary: { main: '#2e7d32' }, // A financial green
    secondary: { main: '#d32f2f' }, // Red for refunds/failures
    background: { default: '#f4f6f8' },
  },
});

const StatCard = ({ title, value, icon, color }) => (
  <Paper elevation={3} sx={{ p: 3, display: 'flex', alignItems: 'center', borderRadius: '12px' }}>
    <Box sx={{ bgcolor: color, borderRadius: '50%', p: 2, mr: 2, color: 'white', display: 'flex' }}>{icon}</Box>
    <Box>
      <Typography variant="h5" fontWeight="bold">{value}</Typography>
      <Typography color="text.secondary">{title}</Typography>
    </Box>
  </Paper>
);

export default function PaymentReports() {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    setTimeout(() => {
      setTransactions(initialTransactions);
      setLoading(false);
    }, 1000);
  }, []);
  
  const summary = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      if (curr.status === 'Success') acc.revenue += curr.amount;
      if (curr.status === 'Refunded') acc.refunds += curr.amount;
      if (curr.status === 'Pending') acc.pending += curr.amount;
      return acc;
    }, { revenue: 0, refunds: 0, pending: 0 });
  }, [transactions]);

  const formatCurrency = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;

  const getStatusChip = (status) => {
    const colorMap = { Success: 'success', Refunded: 'default', Pending: 'warning', Failed: 'error' };
    return <Chip label={status} color={colorMap[status]} size="small" />;
  };

  const getMethodIcon = (method) => {
    const iconMap = { 'Credit Card': <CreditCardIcon />, 'Netbanking': <AccountBalanceWalletIcon />, 'UPI': <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" height={24} /> };
    return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>{iconMap[method]} {method}</Box>;
  };

  if (loading) { /* ... loading spinner JSX ... */ }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold">Payment Reports</Typography>
            <Typography color="text.secondary">Track revenue, refunds, and analyze transaction history.</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="From Date" type="date" size="small" InputLabelProps={{ shrink: true }} defaultValue="2025-08-01" />
            <TextField label="To Date" type="date" size="small" InputLabelProps={{ shrink: true }} defaultValue="2025-08-21" />
          </Box>
        </Box>
        
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}><StatCard title="Total Revenue" value={formatCurrency(summary.revenue)} icon={<AttachMoneyIcon />} color="#2e7d32" /></Grid>
          <Grid item xs={12} md={4}><StatCard title="Total Refunds" value={formatCurrency(summary.refunds)} icon={<CreditCardOffIcon />} color="#d32f2f" /></Grid>
          <Grid item xs={12} md={4}><StatCard title="Pending Payouts" value={formatCurrency(summary.pending)} icon={<HourglassEmptyIcon />} color="#ed6c02" /></Grid>
        </Grid>

        <Paper elevation={3} sx={{ borderRadius: '12px' }}>
          <Toolbar sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight="bold">Transaction History</Typography>
          </Toolbar>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Transaction ID</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Payment Method</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((trx) => (
                  <TableRow key={trx.id} hover>
                    <TableCell sx={{ fontWeight: 'bold' }}>{trx.id}</TableCell>
                    <TableCell>{new Date(trx.date).toLocaleDateString('en-IN')}</TableCell>
                    <TableCell>{trx.customer}</TableCell>
                    <TableCell>{formatCurrency(trx.amount)}</TableCell>
                    <TableCell>{getMethodIcon(trx.method)}</TableCell>
                    <TableCell>{getStatusChip(trx.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]} component="div" count={transactions.length}
            rowsPerPage={rowsPerPage} page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          />
        </Paper>
      </Box>
    </ThemeProvider>
  );
}