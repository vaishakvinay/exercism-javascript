//
// This is only a SKELETON file for the 'Nucleotide Count' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export function countNucleotides(strand) {
  
  if([...strand].some(char => char !== 'A' && char !== 'C' && char !== 'G' && char !== 'T'))
  { throw new Error('Invalid nucleotide in strand');}

  let charMap={ 'A': 0, 'C': 0, 'G': 0, 'T': 0};

  [...strand].forEach(char => {if (char in charMap) { charMap[char]++;}});

  return Object.values(charMap).join(' ');

}
