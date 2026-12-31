//
// This is only a SKELETON file for the 'Perfect Numbers' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const classify = (num) => {
  if(num<=0) throw new Error('Classification is only possible for natural numbers.');

  let result = [];

  for (let divisor = 1; divisor < num; divisor++) {
    if (num % divisor === 0) {
      result.push(divisor);

  }
}
  const total = result.reduce((sum, num) => sum + num, 0);

  if(total===num) return 'perfect';
  else if(total>num) return 'abundant';
  else return 'deficient';
  
};
