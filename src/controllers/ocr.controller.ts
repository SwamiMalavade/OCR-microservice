import { Request, Response } from "express";

export const extractReport = async (req: Request, res: Response) => {
  return res.status(200).json({
    message: "OCR endpoint reached successfully",
  });
};
