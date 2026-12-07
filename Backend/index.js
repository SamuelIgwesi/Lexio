import express, { response } from "express";
import cors from "cors";
import uploadFile from "./uploadFile.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  }),
);

// get user message from frontend
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    // console.log("Received message:", message);

    const botResponse = await uploadFile(message);
    res.status(200).send(botResponse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error occured" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
