//
// This is only a SKELETON file for the 'ETL' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const transform = (input) => {
  let result = {};

  for (const key in input) {
    for (const letter of input[key]) {
      result[letter.toLowerCase()] = Number(key);
    }
  }

  return result;

};
