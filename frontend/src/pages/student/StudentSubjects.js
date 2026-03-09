import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { BottomNavigation, BottomNavigationAction, Container, Paper, Table, TableBody, TableHead, Typography, Box } from '@mui/material';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import CustomBarChart from '../../components/CustomBarChart';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

const StudentSubjects = () => {
    const dispatch = useDispatch();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading, response, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, 'Student'));
    }, [dispatch, currentUser._id]);

    if (response) {
        console.log(response);
    } else if (error) {
        console.log(error);
    }

    const [subjectMarks, setSubjectMarks] = useState([]);
    const [selectedSection, setSelectedSection] = useState('table');

    useEffect(() => {
        if (userDetails) {
            setSubjectMarks(userDetails.examResult || []);
        }
    }, [userDetails]);

    useEffect(() => {
        if (subjectMarks.length === 0) {
            dispatch(getSubjectList(currentUser.sclassName._id, 'ClassSubjects'));
        }
    }, [subjectMarks, dispatch, currentUser.sclassName._id]);

    const handleSectionChange = (event, newSection) => {
        setSelectedSection(newSection);
    };

    const renderTableSection = () => {
        return (
            <>
                <Typography variant="h5" align="center" sx={{ mb: 3, fontWeight: 600 }}>
                    Subject Marks
                </Typography>
                <Box sx={{ backgroundColor: 'white', borderRadius: 3, boxShadow: 3, p: 2 }}>
                    <Table>
                        <TableHead sx={{ backgroundColor: '#E3F2FD' }}>
                            <StyledTableRow>
                                <StyledTableCell sx={{ fontWeight: 600 }}>Subject</StyledTableCell>
                                <StyledTableCell sx={{ fontWeight: 600 }}>Marks</StyledTableCell>
                            </StyledTableRow>
                        </TableHead>
                        <TableBody>
                            {subjectMarks.map((result, index) => {
                                if (!result.subName || !result.marksObtained) {
                                    return null;
                                }
                                return (
                                    <StyledTableRow key={index}>
                                        <StyledTableCell>{result.subName.subName}</StyledTableCell>
                                        <StyledTableCell>{result.marksObtained}</StyledTableCell>
                                    </StyledTableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </Box>
            </>
        );
    };

    const renderChartSection = () => {
        return (
            <Box sx={{ mt: 3, backgroundColor: 'white', borderRadius: 3, boxShadow: 3, p: 3 }}>
                <Typography variant="h5" align="center" sx={{ mb: 2, fontWeight: 600 }}>
                    Performance Chart
                </Typography>
                <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
            </Box>
        );
    };

    const renderClassDetailsSection = () => {
        return (
            <Container sx={{ backgroundColor: 'white', borderRadius: 3, boxShadow: 3, p: 4, mt: 4 }}>
                <Typography variant="h4" align="center" sx={{ fontWeight: 600, mb: 3 }}>
                    Class Details
                </Typography>
                <Typography variant="h6" gutterBottom>
                    You are currently in Class: <strong>{sclassDetails && sclassDetails.sclassName}</strong>
                </Typography>
                <Typography variant="h6" gutterBottom>
                    Subjects Offered:
                </Typography>
                {subjectsList &&
                    subjectsList.map((subject, index) => (
                        <Typography variant="subtitle1" key={index} sx={{ ml: 2 }}>
                            • {subject.subName} ({subject.subCode})
                        </Typography>
                    ))}
            </Container>
        );
    };

    return (
        <Box sx={{ backgroundColor: '#F4F6FA', minHeight: '100vh', py: 4 }}>
            {loading ? (
                <Typography align="center" variant="h6">Loading...</Typography>
            ) : (
                <Container sx={{ mb: 8 }}>
                    {subjectMarks && Array.isArray(subjectMarks) && subjectMarks.length > 0 ? (
                        <>
                            {selectedSection === 'table' && renderTableSection()}
                            {selectedSection === 'chart' && renderChartSection()}

                            <Paper
                                sx={{
                                    position: 'fixed',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    backgroundColor: 'white',
                                    boxShadow: '0px -2px 6px rgba(0,0,0,0.1)',
                                }}
                                elevation={3}
                            >
                                <BottomNavigation
                                    value={selectedSection}
                                    onChange={handleSectionChange}
                                    showLabels
                                    sx={{ bgcolor: '#F0F3FF' }}
                                >
                                    <BottomNavigationAction
                                        label="Table"
                                        value="table"
                                        icon={
                                            selectedSection === 'table'
                                                ? <TableChartIcon color="primary" />
                                                : <TableChartOutlinedIcon />
                                        }
                                    />
                                    <BottomNavigationAction
                                        label="Chart"
                                        value="chart"
                                        icon={
                                            selectedSection === 'chart'
                                                ? <InsertChartIcon color="primary" />
                                                : <InsertChartOutlinedIcon />
                                        }
                                    />
                                </BottomNavigation>
                            </Paper>
                        </>
                    ) : (
                        renderClassDetailsSection()
                    )}
                </Container>
            )}
        </Box>
    );
};

export default StudentSubjects;
