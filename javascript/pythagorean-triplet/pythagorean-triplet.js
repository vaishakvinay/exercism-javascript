//
// This is only a SKELETON file for the 'Pythagorean Triplet' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export function triplets({ minFactor=1,sum, maxFactor=sum}) {
  let result = [];
    for (let a = minFactor; a <= maxFactor; a++) {
    for (let b = a + 1; b <= maxFactor; b++) {
      for (let c = b + 1; c <= maxFactor; c++) {

        if (
          a + b + c === sum &&
          a * a + b * b === c * c
        ) {
          result.push(new Triplet(a, b, c));
        }

        if (a + b + c > sum) break;
      }
    }
  }

  return result;
}

class Triplet {
  constructor(a, b, c) {
    this.a = a;
    this.b = b;
    this.c = c;
  }

  toArray() {
    return [this.a, this.b, this.c];
  }
}
