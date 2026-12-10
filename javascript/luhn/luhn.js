//
// This is only a SKELETON file for the 'Luhn' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const valid = (input) => {

  const newInput = input.replace(/\s/g, '');
  
  if(newInput.length<=1) return false;

  const digits = newInput.split('').map((char, index) => {
  let digit = Number(char);

  if ((newInput.length - 1 - index) % 2 === 1) {
    digit *= 2;

    if (digit > 9) {
      digit -= 9;
    }
  }

  return digit;
});

const sum = digits.reduce((total, digit) => total + digit, 0);
return sum % 10 ===0;
};
