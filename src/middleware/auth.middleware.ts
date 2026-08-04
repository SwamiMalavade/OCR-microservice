import { Request, Response, NextFunction } from "express";
import { env } from "../config/env";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return res.status(401).json({
      success: false,
      message: "Authorization header is missing",
    });
  }

  const token = authorizationHeader.replace("Bearer ", "");

  if (token !== env.AUTH_TOKEN) {
    return res.status(401).json({
      success: false,
      message: "Invalid Bearer token",
    });
  }

  next();
};
