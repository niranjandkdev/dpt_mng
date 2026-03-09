import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Paper, Box, Typography, Checkbox, CircularProgress } from '@mui/material';
import { getAllComplains } from '../../../redux/complainRelated/complainHandle';
import TableTemplate from '../../../components/TableTemplate';

const SeeComplains = () => {
  const dispatch = useDispatch();
  const { complainsList, loading, error, response } = useSelector((state) => state.complain);
  const { currentUser } = useSelector(state => state.user);

  useEffect(() => {
    dispatch(getAllComplains(currentUser._id, "Complain"));
  }, [currentUser._id, dispatch]);

  if (error) {
    console.error(error);
  }

  const complainColumns = [
    { id: 'user', label: 'User', minWidth: 170 },
    { id: 'complaint', label: 'Complaint', minWidth: 100 },
    { id: 'date', label: 'Date', minWidth: 170 },
  ];

  const complainRows = complainsList?.map((complain) => {
    const date = new Date(complain.date);
    const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
    return {
      user: complain.user.name,
      complaint: complain.complaint,
      date: dateString,
      id: complain._id,
    };
  }) || [];

  const ComplainButtonHaver = () => <Checkbox color="primary" />;

  return (
    <Box
      sx={{
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        bgcolor: '#f9f9f9',
        minHeight: '90vh',
      }}
    >
      <Typography variant="h4" fontWeight={600} mb={3}>
        Complaints
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : response ? (
        <Typography variant="h6" color="text.secondary">
          No Complaints Right Now
        </Typography>
      ) : (
        <Paper
          elevation={4}
          sx={{
            width: '100%',
            overflow: 'hidden',
            p: 2,
            borderRadius: 3,
            bgcolor: '#fff',
          }}
        >
          {complainRows.length > 0 ? (
            <TableTemplate
              buttonHaver={ComplainButtonHaver}
              columns={complainColumns}
              rows={complainRows}
            />
          ) : (
            <Typography variant="body1" align="center" color="text.secondary" py={3}>
              No Complaints Available
            </Typography>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default SeeComplains;
