export const validateObservations = (observations: any[]) => {
  const needsReview: string[] = [];

  observations.forEach((observation) => {
    if (
      observation.value === undefined ||
      observation.value === null ||
      isNaN(Number(observation.value))
    ) {
      needsReview.push(observation.testName);
    }

    if (!observation.unit || observation.unit.trim() === "") {
      if (!needsReview.includes(observation.testName)) {
        needsReview.push(observation.testName);
      }
    }
  });

  return needsReview;
};
