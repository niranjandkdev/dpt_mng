import React, { useEffect, useState } from 'react'
import { Container, Grid, Paper, Typography } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import styled from 'styled-components';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import Subject from "../../assets/subjects.svg";
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';

const StudentHomePage = () => {
    const dispatch = useDispatch();
    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);

    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const classID = currentUser.sclassName._id;

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
    }, [dispatch, currentUser._id, classID]);

    const numberOfSubjects = subjectsList && subjectsList.length;

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    return (
        <>
            <MainContainer maxWidth="lg">
                <Grid container spacing={3}>
                    {/* Subject Count Card */}
                    <Grid item xs={12} md={3} lg={3}>
                        <StyledPaper elevation={3}>
                            <Icon src={Subject} alt="Subjects" />
                            <Title>Total Subjects</Title>
                            <Data start={0} end={numberOfSubjects} duration={2.5} />
                        </StyledPaper>
                    </Grid>

                    {/* Attendance Chart */}
                    <Grid item xs={12} md={4} lg={3}>
                        <ChartContainer elevation={3}>
                            {response ? (
                                <StyledText variant="h6">No Attendance Found</StyledText>
                            ) : (
                                <>
                                    {loading ? (
                                        <StyledText variant="h6">Loading...</StyledText>
                                    ) : (
                                        subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                                            <CustomPieChart data={chartData} />
                                        ) : (
                                            <StyledText variant="h6">No Attendance Found</StyledText>
                                        )
                                    )}
                                </>
                            )}
                        </ChartContainer>
                    </Grid>

                    {/* Notice Section */}
                    <Grid item xs={12}>
                        <Paper
                            sx={{
                                p: 3,
                                borderRadius: '16px',
                                backgroundColor: '#fafafa',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                            }}
                        >
                            <SectionHeader variant="h6">Notices</SectionHeader>
                            <SeeNotice />
                        </Paper>
                    </Grid>
                </Grid>
            </MainContainer>
        </>
    );
};

/* ---------- Styled Components ---------- */

const MainContainer = styled(Container)`
  margin-top: 2rem;
  margin-bottom: 2rem;
  font-family: 'Poppins', sans-serif;
`;

const StyledPaper = styled(Paper)`
  padding: 45px 30px;
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0,0,0,0.1);
  }
`;

const ChartContainer = styled(Paper)`
  padding: 35px;
  display: flex;
  flex-direction: column;
  height: 240px;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
`;

const Icon = styled.img`
  width: 64px;
  height: 64px;
  margin-bottom: 12px;
`;

const Title = styled.p`
  font-size: 1.3rem;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-bottom: 10px;
  letter-spacing: 0.5px;
`;

const Data = styled(CountUp)`
  font-size: 2rem;
  font-weight: 700;
  color: #2e7d32;
`;

const StyledText = styled(Typography)`
  font-family: 'Poppins', sans-serif !important;
  color: #444;
  text-align: center;
`;

const SectionHeader = styled(Typography)`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  color: #222;
  margin-bottom: 16px;
`;

export default StudentHomePage;
