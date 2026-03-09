import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { CircularProgress, Box, Typography, TextField, MenuItem, Button, Paper } from '@mui/material';
import Popup from '../../../components/Popup';

const AddStudent = ({ situation }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();

  const { status, currentUser, response, error } = useSelector(state => state.user);
  const { sclassesList } = useSelector(state => state.sclass);

  const [name, setName] = useState('');
  const [rollNum, setRollNum] = useState('');
  const [password, setPassword] = useState('');
  const [className, setClassName] = useState('');
  const [sclassName, setSclassName] = useState('');

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState('');
  const [loader, setLoader] = useState(false);

  const adminID = currentUser._id;
  const role = "Student";
  const attendance = [];

  useEffect(() => {
    if (situation === "Class") setSclassName(params.id);
    dispatch(getAllSclasses(adminID, "Sclass"));
  }, [params.id, situation, adminID, dispatch]);

  const changeHandler = (event) => {
    const selectedName = event.target.value;
    if (selectedName === 'Select Class') {
      setClassName('');
      setSclassName('');
    } else {
      const selectedClass = sclassesList.find(c => c.sclassName === selectedName);
      setClassName(selectedClass.sclassName);
      setSclassName(selectedClass._id);
    }
  };

  const fields = { name, rollNum, password, sclassName, adminID, role, attendance };

  const submitHandler = (event) => {
    event.preventDefault();
    if (!sclassName) {
      setMessage("Please select a class");
      setShowPopup(true);
      return;
    }
    setLoader(true);
    dispatch(registerUser(fields, role));
  };

  useEffect(() => {
    if (status === 'added') {
      dispatch(underControl());
      navigate(-1);
    } else if (status === 'failed') {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === 'error') {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, response, dispatch]);

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '90vh',
        bgcolor: '#f5f5f5',
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 500,
          width: '100%',
          p: 4,
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Typography variant="h4" align="center" gutterBottom fontWeight={600}>
          Add Student
        </Typography>

        <TextField
          label="Name"
          placeholder="Enter student's name"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {situation === "Student" && (
          <TextField
            select
            label="Semester"
            value={className || 'Select Class'}
            onChange={changeHandler}
            fullWidth
            required
          >
            <MenuItem value="Select Class">Select Class</MenuItem>
            {sclassesList.map((c) => (
              <MenuItem key={c._id} value={c.sclassName}>
                {c.sclassName}
              </MenuItem>
            ))}
          </TextField>
        )}

        <TextField
          label="USN Number"
          type="number"
          placeholder="Enter student's Roll Number"
          fullWidth
          value={rollNum}
          onChange={(e) => setRollNum(e.target.value)}
          required
        />

        <TextField
          label="Password"
          type="password"
          placeholder="Enter student's password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button
          variant="contained"
          color="primary"
          type="submit"
          onClick={submitHandler}
          disabled={loader}
          fullWidth
          sx={{ py: 1.5, fontWeight: 600 }}
        >
          {loader ? <CircularProgress size={24} color="inherit" /> : 'Add'}
        </Button>
      </Paper>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default AddStudent;
