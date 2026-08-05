import express from "express";
import morgan from "morgan";

import extractRoutes from "./routes/extract.routes";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Medical OCR Service is Running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
  });
});

app.use("/", extractRoutes);

export default app;
