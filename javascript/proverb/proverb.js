//
// This is only a SKELETON file for the 'Proverb' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const proverb = (...input) => {

  let result=[];
  if (input.length === 0) return '';

  let qualifier = '';
  const lastItem = input[input.length - 1];

  if (typeof lastItem === 'object' && lastItem !== null) {
    qualifier = lastItem.qualifier;
    input.pop();
  }

  
  for (let i = 0; i < input.length - 1; i++) {
    result.push(`For want of a ${input[i]} the ${input[i + 1]} was lost.\n`);
  }

  if (qualifier) {
    result.push(`And all for the want of a ${qualifier} ${input[0]}.`);
  } else {
    result.push(`And all for the want of a ${input[0]}.`);
  }
  
  return result.join('');
};
