import React, { useEffect } from 'react';
import { Container, Grid, Paper, Typography, Box } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import Studenticon from "../../assets/studenticon.jpg";
import classimage from "../../assets/classimage.jpg";
import Lecturer from "../../assets/Lecturer.jpg";
import styled, { createGlobalStyle } from 'styled-components';
import CountUp from 'react-countup';
import { useDispatch, useSelector } from 'react-redux';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';

/* 🔹 Global Font Import */
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  body {
    font-family: 'Poppins', sans-serif !important;
  }
`;

const AdminHomePage = () => {
  const dispatch = useDispatch();
  const { studentsList } = useSelector((state) => state.student);
  const { sclassesList } = useSelector((state) => state.sclass);
  const { teachersList } = useSelector((state) => state.teacher);

  const { currentUser } = useSelector(state => state.user)
  const adminID = currentUser._id;

  useEffect(() => {
    dispatch(getAllStudents(adminID));
    dispatch(getAllSclasses(adminID, "Sclass"));
    dispatch(getAllTeachers(adminID));
  }, [adminID, dispatch]);

  const numberOfStudents = studentsList?.length || 0;
  const numberOfClasses = sclassesList?.length || 0;
  const numberOfTeachers = teachersList?.length || 0;

  return (
    <>
      <GlobalStyle />
      <Container maxWidth="lg" sx={{ mt: 5, mb: 4 }}>
        <Grid container spacing={4}>
          
          {/* Stats Cards */}
          <Grid item xs={12} sm={6} md={4}>
            <StyledCard>
              <IconWrapper>
                <img src={Studenticon} alt="Students" />
              </IconWrapper>
              <Typography variant="h6">Total Students</Typography>
              <Stat>
                <CountUp start={0} end={numberOfStudents} duration={2.5} />
              </Stat>
            </StyledCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <StyledCard>
              <IconWrapper>
                <img src={classimage} alt="Classes" />
              </IconWrapper>
              <Typography variant="h6">Total Sems</Typography>
              <Stat>
                <CountUp start={0} end={numberOfClasses} duration={2.5} />
              </Stat>
            </StyledCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <StyledCard>
              <IconWrapper>
                <img src={Lecturer} alt="Teachers" />
              </IconWrapper>
              <Typography variant="h6">Total Lecturers</Typography>
              <Stat>
                <CountUp start={0} end={numberOfTeachers} duration={2.5} />
              </Stat>
            </StyledCard>
          </Grid>

          {/* Notice Board */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3, boxShadow: 3, borderRadius: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: "#1976d2" }}>
                📢 Latest Notices
              </Typography>
              <SeeNotice />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

/* 🔹 Styled Components */
const StyledCard = styled(Paper)`
  padding: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  border-radius: 20px;
  box-shadow: 0px 6px 18px rgba(0,0,0,0.1);
  transition: all 0.3s ease-in-out;
  background: linear-gradient(145deg, #ffffff, #f1f5f9);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 12px 24px rgba(0,0,0,0.15);
  }

  h6 {
    font-weight: 600;
    color: #333;
  }
`;

const IconWrapper = styled(Box)`
  width: 80px;
  height: 80px;
  margin-bottom: 12px;
  border-radius: 50%;
  overflow: hidden;
  background: #e3f2fd;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 70%;
    height: 70%;
    object-fit: contain;
  }
`;

const Stat = styled(Typography)`
  font-size: 1.9rem;
  font-weight: 700;
  margin-top: 6px;
  color: #2e7d32;
`;

export default AdminHomePage;
