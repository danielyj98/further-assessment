import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const PORT = 3000;

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/24384630/uhtqqpo/";

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

app.post("/api/zapier-trigger", async (req, res) => {
  try {
    const zapierResponse = await axios.post(WEBHOOK_URL, req.body);
    res.json({
      success: true,
      zapierStatus: zapierResponse.data,
    });
  } catch (err) {
    console.error("Error sending to Zapier:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
