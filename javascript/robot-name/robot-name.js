// This is only a SKELETON file for the 'Robot Name' exercise. It's been
// provided as a convenience to get your started writing code faster.
let usedNames = [];

export class Robot {
  constructor() {
    this._name = this.generateName();
  }

  generateName() {
    let result = '';

    do {
      result = '';

      while (result.length < 2) {
        result += String.fromCharCode(
          Math.floor(Math.random() * 26) + 65
        );
      }

      while (result.length < 5) {
        result += String(Math.floor(Math.random() * 10));
      }
    } while (usedNames.includes(result));

    usedNames.push(result);
    return result;
  }

  get name() {
    return this._name;
  }

  reset() {
    this._name = this.generateName();
  }
}

Robot.releaseNames = () => {  usedNames = [];};
