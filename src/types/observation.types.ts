export interface MedicalObservation {
  testName: string;
  value: number;
  unit: string;
  referenceLow?: number;
  referenceHigh?: number;
}
