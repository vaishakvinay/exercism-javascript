//
// This is only a SKELETON file for the 'Allergies' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

const allerg = {
  eggs: 1,
  peanuts: 2,
  shellfish: 4,
  strawberries: 8,
  tomatoes: 16,
  chocolate: 32,
  pollen: 64,
  cats: 128
};

export class Allergies {
  constructor(num) {
    this.num=num;
    
  }

  list() {
      let result = [];

  for (const [allergy, value] of Object.entries(allerg)) {
    if (this.num & value) {
      result.push(allergy);
    }
  }

  return result;
  }

  allergicTo(val) {
  return (this.num & allerg[val]) !== 0;

  }
}
