import Paper from "@mui/material/Paper";

import CircularProgress from "@mui/material/CircularProgress";

const GradientCircularProgress = () => {
  return (
    <Paper
      elevation={4}
      sx={{
        height: "150px",
        width: "150px",
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        backgroundColor: "#FFFFFF",
        borderRadius: "20px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <svg width={0} height={0}>
        <defs>
          <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F6D052" />
            <stop offset="100%" stopColor="#F97C6B" />
          </linearGradient>
        </defs>
      </svg>
      <CircularProgress sx={{ "svg circle": { stroke: "url(#my_gradient)" } }} />
    </Paper>
  );
};

export default GradientCircularProgress;
