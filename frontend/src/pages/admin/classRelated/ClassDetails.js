import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getClassDetails,
  getClassStudents,
  getSubjectList,
} from "../../../redux/sclassRelated/sclassHandle";
import { resetSubjects } from "../../../redux/sclassRelated/sclassSlice";
import {
  Box,
  Container,
  Typography,
  Tab,
  Card,
  CardContent,
  IconButton,
  Grid,
} from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import {
  BlueButton,
  GreenButton,
  PurpleButton,
} from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import DeleteIcon from "@mui/icons-material/Delete";
import PostAddIcon from "@mui/icons-material/PostAdd";
import SpeedDialTemplate from "../../../components/SpeedDialTemplate";
import Popup from "../../../components/Popup";

const ClassDetails = () => {
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { subjectsList, sclassStudents, sclassDetails, loading, response, getresponse } =
    useSelector((state) => state.sclass);

  const classID = params.id;

  useEffect(() => {
    dispatch(getClassDetails(classID, "Sclass"));
    dispatch(getSubjectList(classID, "ClassSubjects"));
    dispatch(getClassStudents(classID));
  }, [dispatch, classID]);

  const [value, setValue] = useState("1");
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const deleteHandler = (deleteID, address) => {
    setMessage("⚠️ Sorry, delete function is disabled for now.");
    setShowPopup(true);
  };

  /* -------------------- Subjects Section -------------------- */
  const subjectColumns = [
    { id: "name", label: "Subject Name", minWidth: 170 },
    { id: "code", label: "Subject Code", minWidth: 100 },
  ];

  const subjectRows =
    subjectsList &&
    subjectsList.map((subject) => ({
      name: subject.subName,
      code: subject.subCode,
      id: subject._id,
    }));

  const SubjectsButtonHaver = ({ row }) => (
    <Box sx={{ display: "flex", gap: 1 }}>
      <IconButton onClick={() => deleteHandler(row.id, "Subject")}>
        <DeleteIcon color="error" />
      </IconButton>
      <BlueButton
        variant="contained"
        onClick={() => navigate(`/Admin/class/subject/${classID}/${row.id}`)}
      >
        View
      </BlueButton>
    </Box>
  );

  const subjectActions = [
    {
      icon: <PostAddIcon color="primary" />,
      name: "Add New Subject",
      action: () => navigate("/Admin/addsubject/" + classID),
    },
    {
      icon: <DeleteIcon color="error" />,
      name: "Delete All Subjects",
      action: () => deleteHandler(classID, "SubjectsClass"),
    },
  ];

  /* -------------------- Students Section -------------------- */
  const studentColumns = [
    { id: "name", label: "Name", minWidth: 170 },
    { id: "rollNum", label: "Roll Number", minWidth: 100 },
  ];

  const studentRows =
    sclassStudents &&
    sclassStudents.map((student) => ({
      name: student.name,
      rollNum: student.rollNum,
      id: student._id,
    }));

  const StudentsButtonHaver = ({ row }) => (
    <Box sx={{ display: "flex", gap: 1 }}>
      <IconButton onClick={() => deleteHandler(row.id, "Student")}>
        <PersonRemoveIcon color="error" />
      </IconButton>
      <BlueButton
        variant="contained"
        onClick={() => navigate("/Admin/students/student/" + row.id)}
      >
        View
      </BlueButton>
      <PurpleButton
        variant="contained"
        onClick={() =>
          navigate("/Admin/students/student/attendance/" + row.id)
        }
      >
        Attendance
      </PurpleButton>
    </Box>
  );

  const studentActions = [
    {
      icon: <PersonAddAlt1Icon color="primary" />,
      name: "Add New Student",
      action: () => navigate("/Admin/class/addstudents/" + classID),
    },
    {
      icon: <PersonRemoveIcon color="error" />,
      name: "Delete All Students",
      action: () => deleteHandler(classID, "StudentsClass"),
    },
  ];

  /* -------------------- Section Components -------------------- */
  const SectionCard = ({ title, children }) => (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 4,
        mb: 3,
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
      }}
    >
      <CardContent>
        <Typography
          variant="h5"
          fontWeight="600"
          gutterBottom
          sx={{
            background: "linear-gradient(90deg, #1e3c72, #2a5298)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );

  const ClassDetailsSection = () => {
    const numberOfSubjects = subjectsList?.length || 0;
    const numberOfStudents = sclassStudents?.length || 0;

    return (
      <SectionCard title={sclassDetails?.sclassName || "Class Details"}>
        <Typography variant="body1" gutterBottom>
          <strong>Number of Subjects:</strong> {numberOfSubjects}
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Number of Students:</strong> {numberOfStudents}
        </Typography>
        <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
          {getresponse && (
            <GreenButton
              variant="contained"
              onClick={() => navigate("/Admin/class/addstudents/" + classID)}
            >
              Add Students
            </GreenButton>
          )}
          {response && (
            <GreenButton
              variant="contained"
              onClick={() => navigate("/Admin/addsubject/" + classID)}
            >
              Add Subjects
            </GreenButton>
          )}
        </Box>
      </SectionCard>
    );
  };

  const ClassSubjectsSection = () => (
    <SectionCard title="Subjects">
      <TableTemplate
        buttonHaver={SubjectsButtonHaver}
        columns={subjectColumns}
        rows={subjectRows}
      />
      <SpeedDialTemplate actions={subjectActions} />
    </SectionCard>
  );

  const ClassStudentsSection = () => (
    <SectionCard title="Students">
      <TableTemplate
        buttonHaver={StudentsButtonHaver}
        columns={studentColumns}
        rows={studentRows}
      />
      <SpeedDialTemplate actions={studentActions} />
    </SectionCard>
  );

  const ClassTeachersSection = () => (
    <SectionCard title="Teachers">
      <Typography variant="body2" color="text.secondary">
        Teachers will be displayed here.
      </Typography>
    </SectionCard>
  );

  /* -------------------- Render -------------------- */
  return (
    <>
      {loading ? (
        <Typography variant="h6" align="center">
          Loading...
        </Typography>
      ) : (
        <Box sx={{ width: "100%", typography: "body1" }}>
          <TabContext value={value}>
            <Box
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                display: "flex",
                justifyContent: "center",
                bgcolor: "white",
                boxShadow: 2,
              }}
            >
              <TabList
                onChange={handleChange}
                sx={{
                  "& .MuiTab-root": {
                    fontWeight: 600,
                    fontFamily: "Poppins",
                    textTransform: "none",
                  },
                  "& .Mui-selected": {
                    color: "#1e3c72",
                  },
                  "& .MuiTabs-indicator": {
                    height: "4px",
                    borderRadius: "4px",
                    background: "linear-gradient(90deg, #1e3c72, #2a5298)",
                  },
                }}
              >
                <Tab label="Details" value="1" />
                <Tab label="Subjects" value="2" />
                <Tab label="Students" value="3" />
                <Tab label="Teachers" value="4" />
              </TabList>
            </Box>

            <Container sx={{ mt: 4, mb: 4 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TabPanel value="1">
                    <ClassDetailsSection />
                  </TabPanel>
                  <TabPanel value="2">
                    <ClassSubjectsSection />
                  </TabPanel>
                  <TabPanel value="3">
                    <ClassStudentsSection />
                  </TabPanel>
                  <TabPanel value="4">
                    <ClassTeachersSection />
                  </TabPanel>
                </Grid>
              </Grid>
            </Container>
          </TabContext>
        </Box>
      )}
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </>
  );
};

export default ClassDetails;
