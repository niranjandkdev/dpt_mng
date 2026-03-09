import { useState } from 'react';
import {
    CssBaseline,
    Box,
    Toolbar,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Navigate, Route, Routes, Link } from 'react-router-dom';

import StudentHomePage from './StudentHomePage';
import StudentProfile from './StudentProfile';
import StudentSubjects from './StudentSubjects';
import ViewStdAttendance from './ViewStdAttendance';
import StudentComplain from './StudentComplain';
import Logout from '../Logout';
import AccountMenu from '../../components/AccountMenu';
import { AppBar } from '../../components/styles';

import logocit from '../../assets/logocit.jpg';

const StudentDashboard = () => {
    const [open, setOpen] = useState(false);
    const toggleDrawer = () => {
        setOpen(!open);
    };

    return (
        <>
            <Box sx={{ display: 'flex', fontFamily: "'Poppins', sans-serif" }}>
                <CssBaseline />

                {/* Top Navigation Bar */}
                <AppBar open={open} position="absolute">
                    <Toolbar sx={styles.appStyled}>
                        <Box sx={styles.logoContainer}>
                            <img src={logocit} alt="Logo" style={styles.logo} />
                            <Typography sx={styles.logoText}>CIT Portal</Typography>
                        </Box>

                        <Box sx={styles.navContainer}>
                            <ListItemButton component={Link} to="/" sx={styles.navButton}>
                                <ListItemIcon sx={styles.icon}><HomeIcon /></ListItemIcon>
                                <ListItemText primary="Home" primaryTypographyProps={styles.navText} />
                            </ListItemButton>

                            <ListItemButton component={Link} to="/Student/subjects" sx={styles.navButton}>
                                <ListItemIcon sx={styles.icon}><AssignmentIcon /></ListItemIcon>
                                <ListItemText primary="Subjects" primaryTypographyProps={styles.navText} />
                            </ListItemButton>

                            <ListItemButton component={Link} to="/Student/attendance" sx={styles.navButton}>
                                <ListItemIcon sx={styles.icon}><ClassOutlinedIcon /></ListItemIcon>
                                <ListItemText primary="Attendance" primaryTypographyProps={styles.navText} />
                            </ListItemButton>

                            <ListItemButton component={Link} to="/Student/complain" sx={styles.navButton}>
                                <ListItemIcon sx={styles.icon}><AnnouncementOutlinedIcon /></ListItemIcon>
                                <ListItemText primary="Complain" primaryTypographyProps={styles.navText} />
                            </ListItemButton>
                        </Box>

                        <AccountMenu />
                    </Toolbar>
                </AppBar>

                {/* Main Content Section */}
                <Box component="main" sx={styles.boxStyled}>
                    <Toolbar />
                    <Routes>
                        <Route path="/" element={<StudentHomePage />} />
                        <Route path="*" element={<Navigate to="/" />} />
                        <Route path="/Student/dashboard" element={<StudentHomePage />} />
                        <Route path="/Student/profile" element={<StudentProfile />} />
                        <Route path="/Student/subjects" element={<StudentSubjects />} />
                        <Route path="/Student/attendance" element={<ViewStdAttendance />} />
                        <Route path="/Student/complain" element={<StudentComplain />} />
                        <Route path="/logout" element={<Logout />} />
                    </Routes>
                </Box>
            </Box>
        </>
    );
};

export default StudentDashboard;

/* -------------------- Styling -------------------- */
const styles = {
    boxStyled: {
        background: 'linear-gradient(to right, #e6ebf0, #f8fafc)',
        flexGrow: 1,
        height: '100vh',
        overflow: 'auto',
        transition: 'all 0.4s ease',
    },

    appStyled: {
        background: 'linear-gradient(90deg, #001F54 0%, #004AAD 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: '32px',
        py: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    },

    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },

    logo: {
        height: '40px',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
    },

    logoText: {
        fontWeight: 600,
        fontSize: '1.1rem',
        color: '#fff',
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
    },

    navContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },

    navButton: {
        color: '#fff',
        borderRadius: '10px',
        px: '12px',
        py: '6px',
        transition: 'background 0.3s ease, transform 0.2s ease',
        '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            transform: 'translateY(-2px)',
        },
    },

    icon: {
        color: '#fff',
        minWidth: '36px',
    },

    navText: {
        fontSize: '0.95rem',
        fontWeight: 500,
        color: '#fff',
    },
};
