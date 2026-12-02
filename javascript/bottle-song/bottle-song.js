//
// This is only a SKELETON file for the 'Bottle Song' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const recite = (initialBottlesCount, takeDownCount) => {
    const numbers = {
    10: 'Ten',
    9: 'Nine',
    8: 'Eight',
    7: 'Seven',
    6: 'Six',
    5: 'Five',
    4: 'Four',
    3: 'Three',
    2: 'Two',
    1: 'One',
    0: 'no',
  };

  const song = [];

  for (let i = 0; i < takeDownCount; i++) {
    let count = initialBottlesCount - i;

    
    const bottleWord = count === 1 ? 'bottle' : 'bottles';
    const nextBottleWord = count - 1 === 1 ? 'bottle' : 'bottles';
    song.push(  `${numbers[count]} green ${bottleWord} hanging on the wall,`,
                `${numbers[count]} green ${bottleWord} hanging on the wall,`,
                `And if one green bottle should accidentally fall,`,
                `There'll be ${numbers[count - 1].toLowerCase()} green ${nextBottleWord} hanging on the wall.`)
    if (i < takeDownCount - 1) {
      song.push('');
    }
  }
  return song;
};
