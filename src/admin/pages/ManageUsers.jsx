import React, { useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

// MUI Core Components
import {
  Box, Paper, Typography, CssBaseline, CircularProgress, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Toolbar, TextField, InputAdornment, Chip, IconButton, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, Avatar, Menu, MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BlockIcon from '@mui/icons-material/Block';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';

// --- MOCK DATA ---
const initialUsers = [
  { id: uuidv4(), name: 'Priya Sharma', email: 'priya.sharma@example.com', role: 'Admin', lastLogin: '2025-08-21 11:45 AM', status: 'Active' },
  { id: uuidv4(), name: 'Rohan Verma', email: 'rohan.verma@example.com', role: 'User', lastLogin: '2025-08-20 08:12 PM', status: 'Active' },
  { id: uuidv4(), name: 'Anjali Singh', email: 'anjali.singh@example.com', role: 'User', lastLogin: '2025-08-19 01:20 PM', status: 'Active' },
  { id: uuidv4(), name: 'Amit Kumar', email: 'amit.kumar@example.com', role: 'User', lastLogin: '2025-07-30 09:00 AM', status: 'Suspended' },
  { id: uuidv4(), name: 'Sneha Patil', email: 'sneha.patil@example.com', role: 'Admin', lastLogin: '2025-08-21 09:30 AM', status: 'Active' },
];

const theme = createTheme({
  palette: {
    primary: { main: '#26a69a' }, // A modern teal
    secondary: { main: '#ec407a' }, // Pink for accents
    background: { default: '#f4f6f8' },
  },
});

// Helper to get initials from a name
const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

export default function ManageUsers() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [openModal, setOpenModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Menu State
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuTarget, setMenuTarget] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setUsers(initialUsers);
      setLoading(false);
    }, 1000);
  }, []);

  const handleMenuClick = (event, user) => {
    setAnchorEl(event.currentTarget);
    setMenuTarget(user);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuTarget(null);
  };

  const handleOpenModal = (user = null) => {
    setIsEditMode(!!user);
    setCurrentUser(user ? { ...user } : { name: '', email: '', role: 'User', status: 'Active' });
    setOpenModal(true);
    handleMenuClose();
  };
  const handleCloseModal = () => setOpenModal(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveUser = () => {
    if (isEditMode) {
      setUsers(prev => prev.map(u => (u.id === currentUser.id ? currentUser : u)));
    } else {
      setUsers(prev => [{ ...currentUser, id: uuidv4(), lastLogin: 'Never' }, ...prev]);
    }
    handleCloseModal();
  };

  const handleDeleteUser = () => {
    if (!menuTarget) return;
    setUsers(prev => prev.filter(u => u.id !== menuTarget.id));
    handleMenuClose();
  };

  const handleToggleSuspend = () => {
    if (!menuTarget) return;
    const newStatus = menuTarget.status === 'Active' ? 'Suspended' : 'Active';
    setUsers(prev => prev.map(u => (u.id === menuTarget.id ? { ...u, status: newStatus } : u)));
    handleMenuClose();
  };
  
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const getRoleChip = (role) => (
    <Chip
      icon={role === 'Admin' ? <AdminPanelSettingsIcon /> : <PersonIcon />}
      label={role}
      color={role === 'Admin' ? 'secondary' : 'default'}
      size="small"
    />
  );
  
  if (loading) { /* ... loading spinner JSX ... */ }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 3, bgcolor: 'background.default' }}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">Manage Users</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>
            Add User
          </Button>
        </Box>
        <Paper elevation={3} sx={{ borderRadius: '12px' }}>
          <Toolbar sx={{ p: 2 }}>
            <TextField
              variant="outlined" size="small" placeholder="Search by name or email..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} sx={{ width: '50%' }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
            />
          </Toolbar>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>User</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>{getInitials(user.name)}</Avatar>
                        <Box>
                          <Typography fontWeight="bold">{user.name}</Typography>
                          <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{getRoleChip(user.role)}</TableCell>
                    <TableCell>{user.lastLogin}</TableCell>
                    <TableCell>
                      <Chip label={user.status} color={user.status === 'Active' ? 'success' : 'error'} size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton onClick={(e) => handleMenuClick(e, user)}><MoreVertIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredUsers.length}
            rowsPerPage={rowsPerPage} page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          />
        </Paper>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={() => handleOpenModal(menuTarget)}><EditIcon fontSize="small" sx={{ mr: 1.5 }} /> Edit</MenuItem>
          <MenuItem onClick={handleToggleSuspend}><BlockIcon fontSize="small" sx={{ mr: 1.5 }} /> {menuTarget?.status === 'Active' ? 'Suspend' : 'Unsuspend'}</MenuItem>
          <MenuItem onClick={handleDeleteUser} sx={{ color: 'error.main' }}><DeleteIcon fontSize="small" sx={{ mr: 1.5 }} /> Delete</MenuItem>
        </Menu>

        <Dialog open={openModal} onClose={handleCloseModal} maxWidth="xs" fullWidth>
          <DialogTitle fontWeight="bold">{isEditMode ? 'Edit User' : 'Add New User'}</DialogTitle>
          <DialogContent>
            <TextField name="name" label="Full Name" value={currentUser?.name || ''} onChange={handleInputChange} fullWidth margin="dense" sx={{ mt: 1 }} autoFocus />
            <TextField name="email" label="Email Address" value={currentUser?.email || ''} onChange={handleInputChange} fullWidth margin="dense" />
            <FormControl fullWidth margin="dense">
              <InputLabel>Role</InputLabel>
              <Select name="role" value={currentUser?.role || 'User'} label="Role" onChange={handleInputChange}>
                <MenuItem value="Admin">Admin</MenuItem>
                <MenuItem value="User">User</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions sx={{ p: '16px 24px' }}>
            <Button onClick={handleCloseModal}>Cancel</Button>
            <Button onClick={handleSaveUser} variant="contained">Save</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}