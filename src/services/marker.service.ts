import axios from "axios";
import FormData from "form-data";
import { env } from "../config/env";

export const extractObservations = async (
  fileBuffer: Buffer,
  fileName: string
) => {
  const formData = new FormData();

  formData.append("file", fileBuffer, {
    filename: fileName,
  });

  formData.append(
    "page_schema",
    JSON.stringify({
      type: "object",
      properties: {
        observations: {
          type: "array",
          items: {
            type: "object",
            properties: {
              testName: { type: "string" },
              value: { type: "number" },
              unit: { type: "string" },
              referenceLow: { type: "number" },
              referenceHigh: { type: "number" },
            },
            required: [
              "testName",
              "value",
              "unit",
              "referenceLow",
              "referenceHigh",
            ],
          },
        },
      },
      required: ["observations"],
    })
  );

  formData.append("output_format", "json");

  const submitResponse = await axios.post(
    "https://www.datalab.to/api/v1/extract",
    formData,
    {
      headers: {
        ...formData.getHeaders(),
        "X-API-Key": env.MARKER_API_KEY,
      },
    }
  );

  const requestCheckUrl = submitResponse.data.request_check_url;

  while (true) {
    const response = await axios.get(requestCheckUrl, {
      headers: {
        "X-API-Key": env.MARKER_API_KEY,
      },
    });
    if (response.data.status === "complete") {
      return JSON.parse(response.data.extraction_schema_json);
    }

    if (response.data.status === "failed") {
      throw new Error(response.data.error);
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
};