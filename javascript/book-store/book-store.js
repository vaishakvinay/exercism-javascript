//
// This is only a SKELETON file for the 'BookStore' exercise. It's been provided as a
// convenience to get you started writing code faster.
//
const BOOK_COST = 800;

const DISCOUNTS = {
  1: 0,
  2: 0.05,
  3: 0.10,
  4: 0.20,
  5: 0.25
};

export const cost = (books) => {

let counts = [0, 0, 0, 0, 0];

for (const book of books) {
  counts[book - 1]++;
}
  let groups = [];

  while (counts.some(count => count > 0)) {
    let group = [];

    for (let i = 0; i < counts.length; i++) {
      if (counts[i] > 0) {
        group.push(i + 1);
        counts[i]--;
      }
    }

    groups.push(group);
  }
   for (let j = 0; j < groups.length; j++) {
    for (let k = j + 1; k < groups.length; k++) {
      if (groups[j].length === 5 && groups[k].length === 3) {
        groups[j].pop();
        groups[k].push(5);
      }
    }
  }
 let total = 0;

  for (const group of groups) {
    const quantity = group.length;
    total += quantity * BOOK_COST * (1 - DISCOUNTS[quantity]);
  }

  return total;

}