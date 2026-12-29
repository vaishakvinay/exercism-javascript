//
// This is only a SKELETON file for the 'Hamming' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const compute = (string1,string2) => {
  if(string1.length !== string2.length)
  throw new Error('strands must be of equal length');

  let count=[];
  [...string1].forEach((char, index) => {
  if (char !== string2[index]) {
    count.push(string2[char])}});
  
  return count.length;



};
