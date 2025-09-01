import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";

import CustomSpinner from "./CustomSpinner";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";

const FeedbackModal = ({ modalOpen, handleClose, loading, responseStatus }) => {
  const message =
    responseStatus === "success"
      ? "Congrats! You've created a new lead"
      : "There was an issue creating the lead";

  const title = responseStatus === "success" ? "Success" : "Error";
  return (
    <Modal
      open={modalOpen}
      onClose={handleClose}
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {loading ? (
        <CustomSpinner />
      ) : (
        <Box
          sx={{
            height: "200px",
            width: "450px",
            backgroundColor: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Alert severity={responseStatus}>{title}</Alert>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              flex: 1,
              p: 2,
            }}
          >
            <Typography sx={{ pt: "32px" }}>{message}</Typography>
            <Button onClick={handleClose} sx={{ alignSelf: "flex-end", mt: 2 }}>
              Ok
            </Button>
          </Box>
        </Box>
      )}
    </Modal>
  );
};

export default FeedbackModal;
