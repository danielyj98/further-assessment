import { useState, useEffect } from "react";
import "./leadSubmitForm.css";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Box from "@mui/material/Box";

import FeedbackModal from "./FeedbackModal";
import countryCodes from "./countryCodes";
import {
  validateEmail,
  validatePhone,
  formatPhoneNumber,
  postLead,
  getPhoneNumbers,
  menuProps,
  imgSrc,
} from "./helpers";

const LeadSubmitForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [formattedPhoneNumber, setFormattedPhoneNumber] = useState("");
  const [code, setCode] = useState("1");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [responseStatus, setResponseStatus] = useState("success");
  const [duplicatePhoneNumber, setDuplicatePhoneNumber] = useState(false);

  useEffect(() => {
    if (phoneNumber.length === 10) {
      getPhoneNumbers(phoneNumber, setDuplicatePhoneNumber);
    } else if (duplicatePhoneNumber) setDuplicatePhoneNumber(false);
  }, [phoneNumber]);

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
    setCode("1");
    await postLead(firstName, lastName, email, code, phoneNumber, setResponseStatus);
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
          <Stack direction="row" spacing={1}>
            <FormControl variant="outlined" size="small" sx={{ width: 85, minHeight: 60 }}>
              <InputLabel id="country-code">Code</InputLabel>
              <Select
                value={code}
                onChange={(e) => setCode(e.target.value)}
                renderValue={(selected) => `+${selected}`}
                MenuProps={menuProps}
                label="Age"
                sx={{ height: 56, backgroundColor: "#FFF9F2" }}
              >
                {countryCodes.map((country) => (
                  <MenuItem
                    key={country.code}
                    value={country.code}
                    sx={{ backgroundColor: "#FFF9F2" }}
                  >
                    +{country.code} ({country.label})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
          </Stack>
          <Button
            variant="contained"
            disabled={!(firstName && lastName && emailValid && phoneNumber) || duplicatePhoneNumber}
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
