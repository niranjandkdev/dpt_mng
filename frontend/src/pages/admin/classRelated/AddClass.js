import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addStuff } from "../../../redux/userRelated/userHandle";
import { underControl } from "../../../redux/userRelated/userSlice";
import { BlueButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";
import classroom4 from "../../../assets/classroom4.jpg";
import styled from "styled-components";

const AddClass = () => {
  const [sclassName, setSclassName] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userState = useSelector((state) => state.user);
  const { status, currentUser, response, error, tempDetails } = userState;

  const adminID = currentUser._id;
  const address = "Sclass";

  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const fields = {
    sclassName,
    adminID,
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    dispatch(addStuff(fields, address));
  };

  useEffect(() => {
    if (status === "added" && tempDetails) {
      navigate("/Admin/classes/class/" + tempDetails._id);
      dispatch(underControl());
      setLoader(false);
    } else if (status === "failed") {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === "error") {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch, tempDetails]);

  return (
    <>
      <StyledContainer>
        <Card>
          {/* Header */}
          <HeaderSection>
            <img src={classroom4} alt="classroom" />
            <Overlay />
            <Typography variant="h5" className="title">
              Create a New Branch
            </Typography>
            <Typography variant="body2" className="subtitle">
              Add and manage your academic branches seamlessly
            </Typography>
          </HeaderSection>

          {/* Form */}
          <FormSection onSubmit={submitHandler}>
            <Stack spacing={3}>
              <TextField
                label="Branch Name"
                variant="outlined"
                value={sclassName}
                onChange={(event) => setSclassName(event.target.value)}
                required
                fullWidth
                InputLabelProps={{ style: { fontFamily: "Poppins" } }}
                inputProps={{
                  style: {
                    fontFamily: "Poppins",
                    borderRadius: "10px",
                  },
                }}
              />

              <BlueButton
                fullWidth
                size="large"
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  textTransform: "none",
                  py: 1.3,
                  borderRadius: "10px",
                  fontSize: "1rem",
                  background: "linear-gradient(90deg, #1e3c72, #2a5298)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #2a5298, #1e3c72)",
                  },
                }}
                variant="contained"
                type="submit"
                disabled={loader}
              >
                {loader ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Create Branch"
                )}
              </BlueButton>

              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate(-1)}
                sx={{
                  fontFamily: "Poppins",
                  textTransform: "none",
                  fontWeight: 500,
                  borderRadius: "10px",
                  py: 1.2,
                  "&:hover": {
                    backgroundColor: "#f9fafc",
                  },
                }}
              >
                Cancel
              </Button>
            </Stack>
          </FormSection>
        </Card>
      </StyledContainer>

      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </>
  );
};

export default AddClass;

/* 🎨 Styled Components */
const StyledContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
  font-family: "Poppins", sans-serif;
`;

const Card = styled(Box)`
  width: 100%;
  max-width: 520px;
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.1);
`;

const HeaderSection = styled(Box)`
  position: relative;
  height: 200px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .title {
    position: absolute;
    bottom: 45px;
    left: 20px;
    font-weight: 600;
    font-family: "Poppins";
    color: white;
    font-size: 1.5rem;
    text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.4);
  }

  .subtitle {
    position: absolute;
    bottom: 20px;
    left: 20px;
    color: #f1f5f9;
    font-family: "Poppins";
    font-size: 0.9rem;
    text-shadow: 0px 1px 3px rgba(0, 0, 0, 0.3);
  }
`;

const Overlay = styled(Box)`
  position: absolute;
  inset: 0;
  background: rgba(30, 60, 114, 0.55);
`;

const FormSection = styled("form")`
  padding: 2rem;
  background: #ffffff;
`;
