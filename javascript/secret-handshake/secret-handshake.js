//
// This is only a SKELETON file for the 'Secret Handshake' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const commands = (num) => {
  const secretHandshake = {
    '00001': 'wink',
    '00010': 'double blink',
    '00100': 'close your eyes',
    '01000': 'jump',
    '10000': 'reverse'
  };

  if (num === 0) {
    return [];
  }

  const binary = num.toString(2).padStart(5, '0');
  let result = [];

  for (let i = binary.length - 1; i >= 0; i--) {
    if (binary[i] === '1') {
      const key = (2 ** (binary.length - 1 - i)).toString(2).padStart(5, '0');

      if (secretHandshake[key] === 'reverse') {
        result.reverse();
      } else {
        result.push(secretHandshake[key]);
      }
    }
  }

  return result;
};