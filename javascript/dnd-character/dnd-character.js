//
// This is only a SKELETON file for the 'D&D Character' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const abilityModifier = (input) => {
    if (input < 3) {
    throw new Error('Ability scores must be at least 3');
  }

  if (input > 18) {
    throw new Error('Ability scores can be at most 18');
  }

  return Math.floor((input-10)/2);
};

export class Character {

    constructor() {
    this._strength = Character.rollAbility();
    this._dexterity = Character.rollAbility();
    this._constitution = Character.rollAbility();
    this._intelligence = Character.rollAbility();
    this._wisdom = Character.rollAbility();
    this._charisma = Character.rollAbility();
  }
  static rollAbility() {
    let result=[];

    while (result.length < 4) result.push(Math.floor(Math.random() * 6) + 1);

    return [...result].sort((a, b) => b - a).slice(0, 3).reduce((sum, die) => sum + die, 0);
  }

  get strength() {
    return this._strength;
  }

  get dexterity() {
    return this._dexterity;
  }

  get constitution() {
    return this._constitution;
  }

  get intelligence() {
    return this._intelligence;
  }

  get wisdom() {
    return this._wisdom;
  }

  get charisma() {
    return this._charisma;
  }

  get hitpoints() {
    return 10 + abilityModifier(this.constitution);
  }
}
