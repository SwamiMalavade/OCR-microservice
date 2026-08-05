const getInterpretation = (value: number, low?: number, high?: number) => {
  if (low !== undefined && value < low) {
    return {
      code: "L",
      display: "Low",
    };
  }

  if (high !== undefined && value > high) {
    return {
      code: "H",
      display: "High",
    };
  }

  return {
    code: "N",
    display: "Normal",
  };
};

export const createFHIRBundle = (
  observations: any[],
  needsReview: string[],
) => {
  return {
    resourceType: "Bundle",
    type: "collection",

    entry: observations.map((observation) => {
      const interpretation = getInterpretation(
        Number(observation.value),
        observation.referenceLow,
        observation.referenceHigh,
      );

      return {
        resource: {
          resourceType: "Observation",

          status: "preliminary",

          code: {
            text: observation.testName,
          },

          valueQuantity: {
            value: Number(observation.value),
            unit: observation.unit,
            system: "http://unitsofmeasure.org",
            code: observation.unit,
          },

          interpretation: [
            {
              coding: [
                {
                  system:
                    "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                  code: interpretation.code,
                  display: interpretation.display,
                },
              ],
            },
          ],

          referenceRange: [
            {
              low: {
                value: observation.referenceLow,
                unit: observation.unit,
              },
              high: {
                value: observation.referenceHigh,
                unit: observation.unit,
              },
            },
          ],
        },
      };
    }),

    meta: {
      source: "ocr-extraction",
      needsReview,
    },
  };
};
