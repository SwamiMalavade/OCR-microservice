import { Router } from "express";
import { extractReport } from "../controllers/ocr.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { uploadMiddleware } from "../middleware/upload.middleware";

const router = Router();

router.post("/extract", authMiddleware, uploadMiddleware, extractReport);

export default router;
