//
// This is only a SKELETON file for the 'Lens Person' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

/* eslint-disable no-unused-vars */
import { Person } from './person.js';
import { Name } from './name.js';
import { Born } from './born.js';
import { Address } from './address.js';
import { Lens } from './lens.js';

// Implement the nameLens with the getter and setter
export const nameLens = new Lens(
  (person) => {
    return person.name;
  },
  (person, newName) => {
    return new Person(newName, person.born, person.address);
  },
);

// Implement the bornAtLens with the getter and setter
export const bornAtLens = new Lens(
  (person) => {
    return person.born.bornAt;
  },
  (person, bornAt) => {
    return new Person(
    person.name,
    new Born(bornAt, person.born.bornOn),
    person.address
  );
  },
);

// Implement the streetLens with the getter and setter
export const streetLens = new Lens(
  (person) => {
    return person.address.street;
  },
  (person, street) => {
    return new Person(
    person.name,
    person.born,
    new Address(person.address.houseNumber, street, person.address.place, person.address.country)
    );
  },
);
