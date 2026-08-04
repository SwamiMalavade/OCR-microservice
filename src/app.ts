import express from "express";
import morgan from "morgan";
import ocrRoutes from "./routes/ocr.routes";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Medical OCR Service is running",
  });
});

app.use("/", ocrRoutes);

export default app;
