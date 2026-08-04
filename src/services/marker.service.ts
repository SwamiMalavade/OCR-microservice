import axios from "axios";
import FormData from "form-data";
import { Express } from "express";

import { env } from "../config/env";
import { MarkerUploadResponse } from "../types/marker.types";

class MarkerService {
  async submitDocument(
    file: Express.Multer.File,
  ): Promise<MarkerUploadResponse> {
    const formData = new FormData();

    formData.append("file", file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype,
    });

    formData.append("output_format", "markdown");
    formData.append("mode", "balanced");

    try {
      const response = await axios.post<MarkerUploadResponse>(
        env.MARKER_API_URL,
        formData,
        {
          headers: {
            ...formData.getHeaders(),
            "X-Api-Key": env.MARKER_API_KEY,
          },
        },
      );

      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message ||
          "Failed to submit document to Marker API",
      );
    }
  }
}

export default new MarkerService();
