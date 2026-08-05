import { validateObservations } from "../src/utils/validator";

describe("Validation Test", () => {
  it("should identify invalid observations", () => {
    const observations = [
      {
        testName: "Hemoglobin",
        value: "11.2*",
        unit: "g/dL",
      },
      {
        testName: "Glucose",
        value: 100,
        unit: "",
      },
      {
        testName: "Creatinine",
        value: 1.2,
        unit: "mg/dL",
      },
    ];

    const result = validateObservations(observations);

    expect(result).toEqual(["Hemoglobin", "Glucose"]);
  });
});
