//
// This is only a SKELETON file for the 'OCR Numbers' exercise. It's been provided as a
// convenience to get you started writing code faster.
//
const digits = {
  ' _ \n| |\n|_|\n   ': '0',
  '   \n  |\n  |\n   ': '1',
  ' _ \n _|\n|_ \n   ': '2',
  ' _ \n _|\n _|\n   ': '3',
  '   \n|_|\n  |\n   ': '4',
  ' _ \n|_ \n _|\n   ': '5',
  ' _ \n|_ \n|_|\n   ': '6',
  ' _ \n  |\n  |\n   ': '7',
  ' _ \n|_|\n|_|\n   ': '8',
  ' _ \n|_|\n _|\n   ': '9',
  
};
export const convert = (input) => {
  const rows = input.split('\n');
  let result = [];

  for (let i = 0; i < rows.length; i += 4) {
    let pattern = [];

    for (let j = 0; j < rows[i].length; j += 3) {
      pattern.push(
        rows.slice(i, i + 4)
          .map(row => row.slice(j, j + 3))
          .join('\n')
      );
    }

    result.push(pattern.map(p => digits[p] || '?').join(''));
  }

  return result.join(',');
};
