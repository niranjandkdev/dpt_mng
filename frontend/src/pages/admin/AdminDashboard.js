import React, { useState } from 'react';
import {
    CssBaseline,
    Box,
    Toolbar,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from '@mui/material';
import { Navigate, Route, Routes, Link } from 'react-router-dom';
import { AppBar } from '../../components/styles';
import Logout from '../Logout';
import AdminProfile from './AdminProfile';
import AdminHomePage from './AdminHomePage';
import AddStudent from './studentRelated/AddStudent';
import SeeComplains from './studentRelated/SeeComplains';
import ShowStudents from './studentRelated/ShowStudents';
import StudentAttendance from './studentRelated/StudentAttendance';
import StudentExamMarks from './studentRelated/StudentExamMarks';
import ViewStudent from './studentRelated/ViewStudent';
import AddNotice from './noticeRelated/AddNotice';
import ShowNotices from './noticeRelated/ShowNotices';
import ShowSubjects from './subjectRelated/ShowSubjects';
import SubjectForm from './subjectRelated/SubjectForm';
import ViewSubject from './subjectRelated/ViewSubject';
import AddTeacher from './teacherRelated/AddTeacher';
import ChooseClass from './teacherRelated/ChooseClass';
import ChooseSubject from './teacherRelated/ChooseSubject';
import ShowTeachers from './teacherRelated/ShowTeachers';
import TeacherDetails from './teacherRelated/TeacherDetails';
import AddClass from './classRelated/AddClass';
import ClassDetails from './classRelated/ClassDetails';
import ShowClasses from './classRelated/ShowClasses';
import AccountMenu from '../../components/AccountMenu';

import HomeIcon from "@mui/icons-material/Home";
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import ReportIcon from '@mui/icons-material/Report';

import logocit from '../../assets/logocit.jpg';

const LogoTitle = () => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={logocit} alt="Logo" style={{ width: '38px', borderRadius: '50%' }} />
            <Typography variant="h6" sx={{ fontWeight: 600, fontFamily: 'Poppins' }}>
                CIT Admin
            </Typography>
        </div>
    );
};

const AdminDashboard = () => {
    const [open] = useState(false);

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />

            {/* AppBar */}
            <AppBar open={open} position='absolute' elevation={3} sx={styles.appBar}>
                <Toolbar sx={styles.toolbar}>
                    <LogoTitle />

                    <Box sx={styles.navLinks}>
                        <NavItem to="/" icon={<HomeIcon />} text="Home" />
                        <NavItem to="/Admin/classes" icon={<ClassOutlinedIcon />} text="Semester" />
                        <NavItem to="/Admin/subjects" icon={<AssignmentIcon />} text="Subjects" />
                        <NavItem to="/Admin/teachers" icon={<SupervisorAccountOutlinedIcon />} text="Lecturers" />
                        <NavItem to="/Admin/students" icon={<PersonOutlineIcon />} text="Students" />
                        <NavItem to="/Admin/notices" icon={<AnnouncementOutlinedIcon />} text="Notices" />
                        <NavItem to="/Admin/complains" icon={<ReportIcon />} text="Complains" />
                    </Box>

                    <AccountMenu />
                </Toolbar>
            </AppBar>

            {/* Main Content */}
            <Box component="main" sx={styles.mainBox}>
                <Toolbar />
                <Routes>
                    <Route path="/" element={<AdminHomePage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                    <Route path="/Admin/dashboard" element={<AdminHomePage />} />
                    <Route path="/Admin/profile" element={<AdminProfile />} />
                    <Route path="/Admin/complains" element={<SeeComplains />} />

                    {/* Notices */}
                    <Route path="/Admin/addnotice" element={<AddNotice />} />
                    <Route path="/Admin/notices" element={<ShowNotices />} />

                    {/* Subjects */}
                    <Route path="/Admin/subjects" element={<ShowSubjects />} />
                    <Route path="/Admin/subjects/subject/:classID/:subjectID" element={<ViewSubject />} />
                    <Route path="/Admin/subjects/chooseclass" element={<ChooseClass situation="Subject" />} />
                    <Route path="/Admin/addsubject/:id" element={<SubjectForm />} />
                    <Route path="/Admin/class/subject/:classID/:subjectID" element={<ViewSubject />} />
                    <Route path="/Admin/subject/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
                    <Route path="/Admin/subject/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />

                    {/* Classes */}
                    <Route path="/Admin/addclass" element={<AddClass />} />
                    <Route path="/Admin/classes" element={<ShowClasses />} />
                    <Route path="/Admin/classes/class/:id" element={<ClassDetails />} />
                    <Route path="/Admin/class/addstudents/:id" element={<AddStudent situation="Class" />} />

                    {/* Students */}
                    <Route path="/Admin/addstudents" element={<AddStudent situation="Student" />} />
                    <Route path="/Admin/students" element={<ShowStudents />} />
                    <Route path="/Admin/students/student/:id" element={<ViewStudent />} />
                    <Route path="/Admin/students/student/attendance/:id" element={<StudentAttendance situation="Student" />} />
                    <Route path="/Admin/students/student/marks/:id" element={<StudentExamMarks situation="Student" />} />

                    {/* Teachers */}
                    <Route path="/Admin/teachers" element={<ShowTeachers />} />
                    <Route path="/Admin/teachers/teacher/:id" element={<TeacherDetails />} />
                    <Route path="/Admin/teachers/chooseclass" element={<ChooseClass situation="Teacher" />} />
                    <Route path="/Admin/teachers/choosesubject/:id" element={<ChooseSubject situation="Norm" />} />
                    <Route path="/Admin/teachers/choosesubject/:classID/:teacherID" element={<ChooseSubject situation="Teacher" />} />
                    <Route path="/Admin/teachers/addteacher/:id" element={<AddTeacher />} />

                    <Route path="/logout" element={<Logout />} />
                </Routes>
            </Box>
        </Box>
    );
};

export default AdminDashboard;

/* 🔹 Reusable Nav Item Component */
const NavItem = ({ to, icon, text }) => (
    <ListItemButton
        component={Link}
        to={to}
        sx={styles.navItem}
    >
        <ListItemIcon sx={{ color: 'white', minWidth: 36 }}>{icon}</ListItemIcon>
        <ListItemText
            primary={text}
            primaryTypographyProps={{ fontFamily: 'Poppins', fontWeight: 500 }}
        />
    </ListItemButton>
);

const styles = {
    appBar: {
        background: 'linear-gradient(90deg, #1e3c72, #2a5298)', // professional blue gradient
    },
    toolbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: 2,
    },
    navLinks: {
        display: 'flex',
        gap: '10px',
    },
    navItem: {
        borderRadius: '8px',
        color: 'white',
        transition: 'all 0.3s ease',
        '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
        },
    },
    mainBox: {
        flexGrow: 1,
        backgroundColor: '#f9f9fb',
        minHeight: '100vh',
        padding: 3,
    },
};
