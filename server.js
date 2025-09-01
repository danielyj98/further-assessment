import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const PORT = 3000;

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/24384630/uhtqqpo/";
const FURTHER_API_URL = "https://api.talkfurther.com/api/v1/leads?community_id=142430";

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

app.get("/api/get-phones", async (req, res) => {
  try {
    const response = await axios.get(FURTHER_API_URL, {
      headers: {
        Authorization: `Api-Key ${import.meta.env.VITE_API_KEY}`,
      },
    });
    const phoneNumbers = response.data.results.map((lead) => lead.phone);
    res.status(200).send(phoneNumbers);
  } catch (err) {
    console.error("Error grabbing numbers:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});
