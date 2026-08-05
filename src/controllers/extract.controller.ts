import { Request, Response } from "express";

import { extractObservations } from "../services/marker.service";
import { validateObservations } from "../utils/validator";
import { createFHIRBundle } from "../utils/fhir";

export const extractReport = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const extractedData = await extractObservations(
      req.file.buffer,
      req.file.originalname,
    );

    if (
      !extractedData.observations ||
      extractedData.observations.length === 0
    ) {
      return res.status(422).json({
        success: false,
        message: "OCR returned no extractable observations",
      });
    }

    const needsReview = validateObservations(extractedData.observations);

    const bundle = createFHIRBundle(extractedData.observations, needsReview);

    return res.status(200).json(bundle);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};
