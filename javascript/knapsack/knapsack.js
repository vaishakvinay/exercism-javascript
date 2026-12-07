//
// This is only a SKELETON file for the 'Knapsack' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const knapsack = (maximumWeight, items) => {

  if (items.length === 0) return 0;

  const takeOrSkip = (maxWeight, index) => {

    if (index === items.length) return 0;

    const takeValue = items[index].weight <= maxWeight
      ? items[index].value + takeOrSkip(maxWeight - items[index].weight, index + 1)
      : 0;

    const skipValue = takeOrSkip(maxWeight, index + 1);

    return Math.max(takeValue, skipValue);
  };

  return takeOrSkip(maximumWeight, 0);
};
