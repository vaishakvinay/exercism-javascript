//
// This is only a SKELETON file for the 'Robot Simulator' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class InvalidInputError extends Error {
  constructor(message) {
    super();
    this.message = message || 'Invalid Input';
  }
}

export class Robot {
  constructor(x=0,y=0,direction='north') {
  this.x = x;
  this.y = y;
  this.direction = direction;
}
  get bearing() {
    return this.direction;
  }

  get coordinates() {
    return [this.x, this.y];
  }

  place({ x, y, direction }) {
  if (!['north', 'east', 'south', 'west'].includes(direction)) {
  throw new InvalidInputError();
  }
  this.x = x;
  this.y = y;
  this.direction = direction;
  }

  evaluate(instructions) {
  
  const directions = ['north', 'east', 'south', 'west'];

  for (const instruction of instructions) {
    if(instruction==='R'){
         
      let index = directions.indexOf(this.direction);
      index = (index + 1) % 4;
      this.direction = directions[index];
    }
    if (instruction === 'L') {
    let index = directions.indexOf(this.direction);
    index = (index + 3) % 4;
    this.direction = directions[index];
    }
    if (instruction === 'A'){
  if (this.direction === 'north') {
    this.y += 1;
  } else if (this.direction === 'south') {
    this.y -= 1;
  } else if (this.direction === 'east') {
    this.x += 1;
  } else if (this.direction === 'west') {
    this.x -= 1;
  }
    }

  }
    
  }
}
