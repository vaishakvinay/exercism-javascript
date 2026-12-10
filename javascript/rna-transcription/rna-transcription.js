//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const toRna = (input) => {
  const rna = {
  G: 'C',
  C: 'G',
  T: 'A',
  A: 'U',
};

 return input.split('').map((value) => rna[value]).join('');
};
