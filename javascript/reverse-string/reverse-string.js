//
// This is only a SKELETON file for the 'Reverse String' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const reverseString = (input) => {
  const segmenter = new Intl.Segmenter();

  return [...segmenter.segment(input)]
    .reverse()
    .map(item => item.segment)
    .join('');
};
