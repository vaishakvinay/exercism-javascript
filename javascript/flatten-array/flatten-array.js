//
// This is only a SKELETON file for the 'Flatten Array' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const flatten = (input) => {
  

  let result = [];

  for (const item of input) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else if (item !== null) {
      result.push(item);
    }
  }

  return result;

};
