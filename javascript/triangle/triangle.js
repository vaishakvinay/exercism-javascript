//
// This is only a SKELETON file for the 'Triangle' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Triangle {
  constructor(...sides) {
    this.sides=sides;
  
  }
  get isValid() {
  const [a, b, c] = this.sides;
  return a > 0 && b > 0 && c > 0 &&
         a + b > c &&
         a + c > b &&
         b + c > a;
  }

  get isEquilateral() {
    return this.isValid && this.sides[0]===this.sides[1] && this.sides[1]===this.sides[2];
  }

  get isIsosceles() {
    return this.isValid &&(this.sides[0]===this.sides[1]||this.sides[1]===this.sides[2]||this.sides[0]===this.sides[2]);
  }

  get isScalene() {
     return this.isValid && this.sides[0]!==this.sides[1] && this.sides[1]!==this.sides[2] && this.sides[0]!==this.sides[2];
  }
}
