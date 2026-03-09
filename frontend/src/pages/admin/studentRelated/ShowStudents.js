import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import {
  Paper, Box, IconButton, Typography, Button, ButtonGroup, ClickAwayListener, Grow, Popper, MenuItem, MenuList, CircularProgress
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';
import { BlackButton, BlueButton, GreenButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';

const ShowStudents = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { studentsList, loading, error, response } = useSelector((state) => state.student);
  const { currentUser } = useSelector(state => state.user);

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    dispatch(getAllStudents(currentUser._id));
  }, [currentUser._id, dispatch]);

  const deleteHandler = (deleteID, address) => {
    setMessage("Sorry, the delete function has been disabled for now.");
    setShowPopup(true);
    // Uncomment below if you want deletion functionality:
    // dispatch(deleteUser(deleteID, address))
    //   .then(() => dispatch(getAllStudents(currentUser._id)));
  };

  if (error) console.error(error);

  const studentColumns = [
    { id: 'name', label: 'Name', minWidth: 170 },
    { id: 'rollNum', label: 'Roll Number', minWidth: 100 },
    { id: 'sclassName', label: 'Class', minWidth: 170 },
  ];

  const studentRows = studentsList?.map(student => ({
    name: student.name,
    rollNum: student.rollNum,
    sclassName: student.sclassName.sclassName,
    id: student._id,
  })) || [];

  const StudentButtonHaver = ({ row }) => {
    const options = ['Take Attendance', 'Provide Marks'];
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const handleClick = () => {
      if (selectedIndex === 0) navigate(`/Admin/students/student/attendance/${row.id}`);
      else navigate(`/Admin/students/student/marks/${row.id}`);
    };

    const handleMenuItemClick = (event, index) => {
      setSelectedIndex(index);
      setOpen(false);
    };

    const handleToggle = () => setOpen(prev => !prev);
    const handleClose = (event) => {
      if (anchorRef.current && anchorRef.current.contains(event.target)) return;
      setOpen(false);
    };

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton onClick={() => deleteHandler(row.id, "Student")}>
          <PersonRemoveIcon color="error" />
        </IconButton>
        <BlueButton variant="contained" onClick={() => navigate(`/Admin/students/student/${row.id}`)}>
          View
        </BlueButton>
        <ButtonGroup variant="contained" ref={anchorRef}>
          <Button onClick={handleClick}>{options[selectedIndex]}</Button>
          <BlackButton
            size="small"
            aria-controls={open ? 'split-button-menu' : undefined}
            aria-expanded={open ? 'true' : undefined}
            aria-label="select action"
            aria-haspopup="menu"
            onClick={handleToggle}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </BlackButton>
        </ButtonGroup>
        <Popper open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal sx={{ zIndex: 1 }}>
          {({ TransitionProps, placement }) => (
            <Grow {...TransitionProps} style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}>
              <Paper>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList autoFocusItem>
                    {options.map((option, index) => (
                      <MenuItem
                        key={option}
                        selected={index === selectedIndex}
                        onClick={(event) => handleMenuItemClick(event, index)}
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </Box>
    );
  };

  const actions = [
    { icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Student', action: () => navigate("/Admin/addstudents") },
    { icon: <PersonRemoveIcon color="error" />, name: 'Delete All Students', action: () => deleteHandler(currentUser._id, "Students") },
  ];

  return (
    <Box sx={{ p: 3, minHeight: '90vh', bgcolor: '#f9f9f9' }}>
      <Typography variant="h4" fontWeight={600} mb={3}>Students</Typography>

      {loading ? (
        <CircularProgress />
      ) : response ? (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <GreenButton variant="contained" onClick={() => navigate("/Admin/addstudents")}>
            Add Students
          </GreenButton>
        </Box>
      ) : (
        <Paper sx={{ width: '100%', overflow: 'hidden', p: 2, borderRadius: 3 }}>
          {studentRows.length > 0 ? (
            <TableTemplate buttonHaver={StudentButtonHaver} columns={studentColumns} rows={studentRows} />
          ) : (
            <Typography align="center" color="text.secondary" py={3}>
              No Students Available
            </Typography>
          )}
          <SpeedDialTemplate actions={actions} />
        </Paper>
      )}

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ShowStudents;
