//
// This is only a SKELETON file for the 'Scrabble Score' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const score = (input) => {
  const letters = [
  ['AEIOULNRST', 1],
  ['DG', 2],
  ['BCMP', 3],
  ['FHVWY', 4],
  ['K', 5],
  ['JX', 8],
  ['QZ', 10]
];

let result = 0;

for (const letter of input.toUpperCase()) {
  for (const group of letters) {
    if (group[0].includes(letter)) {
      result += group[1];
    }
  }
}
 return result; 
};
