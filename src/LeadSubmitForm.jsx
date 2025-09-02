import { useState, useEffect } from "react";
import "./leadSubmitForm.css";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Box from "@mui/material/Box";

import FeedbackModal from "./FeedbackModal";

import {
  validateEmail,
  validatePhone,
  formatPhoneNumber,
  postLead,
  getPhoneNumbers,
  imgSrc,
} from "./helpers";

const LeadSubmitForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [formattedPhoneNumber, setFormattedPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [responseStatus, setResponseStatus] = useState("success");
  const [duplicatePhoneNumber, setDuplicatePhoneNumber] = useState(false);

  useEffect(() => {
    if (phoneNumber.length === 10) {
      getPhoneNumbers(phoneNumber, setDuplicatePhoneNumber);
    } else if (duplicatePhoneNumber) setDuplicatePhoneNumber(false);
  }, [phoneNumber]);

  // Ensures that if a user is able to squeeze in a duplicate number that the warning won't persist after submission
  useEffect(() => {
    if (!phoneNumber.length) setDuplicatePhoneNumber(false);
  }, [duplicatePhoneNumber]);

  const emailValid = validateEmail(email);
  const phoneValid = validatePhone(phoneNumber);

  const handlePhoneChange = (e) => {
    const { raw, display } = formatPhoneNumber(e.target.value);
    setPhoneNumber(raw);
    setFormattedPhoneNumber(display);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setModalOpen(true);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setFormattedPhoneNumber("");
    await postLead(firstName, lastName, email, phoneNumber, setResponseStatus);
    setLoading(false);
  };

  return (
    <Box>
      <Stack spacing={4}>
        <img height="40" src={imgSrc} />
        <Stack spacing={2} sx={{ minWidth: 300 }}>
          <TextField
            id="first-name"
            label="First Name"
            variant="outlined"
            onChange={(e) => setFirstName(e.target.value)}
            value={firstName}
            sx={{ backgroundColor: "#FFF9F2" }}
          />
          <TextField
            id="last-name"
            label="Last Name"
            variant="outlined"
            onChange={(e) => setLastName(e.target.value)}
            value={lastName}
            sx={{ backgroundColor: "#FFF9F2" }}
          />
          <TextField
            id="email"
            label="Email"
            variant="outlined"
            error={!emailValid}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            sx={{ backgroundColor: "#FFF9F2" }}
          />
          <TextField
            id="phone-number"
            label="Phone Number"
            variant="outlined"
            error={!phoneValid || duplicatePhoneNumber}
            onChange={handlePhoneChange}
            value={formattedPhoneNumber}
            sx={{
              flexGrow: 1,
              textAlign: "center",
              backgroundColor: "#FFF9F2",
              height: "100%",
            }}
          />
          <Button
            variant="contained"
            disabled={
              !(firstName && lastName && email && emailValid && phoneNumber) || duplicatePhoneNumber
            }
            onClick={handleSubmit}
            sx={{ backgroundColor: "#245DB7" }}
          >
            Submit
          </Button>
        </Stack>
      </Stack>
      <FeedbackModal
        loading={loading}
        handleClose={handleClose}
        modalOpen={modalOpen}
        responseStatus={responseStatus}
      />
      <Snackbar
        open={duplicatePhoneNumber}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{ pt: "70px" }}
      >
        <Alert severity="warning">Phone number already in use</Alert>
      </Snackbar>
    </Box>
  );
};

export default LeadSubmitForm;
