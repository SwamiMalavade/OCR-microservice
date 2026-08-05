import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware";
import upload from "../middleware/upload.middleware";
import { extractReport } from "../controllers/extract.controller";

const router = Router();

router.post(
  "/extract",
  authMiddleware,
  upload.single("file"),
  extractReport,
);

export default router;
