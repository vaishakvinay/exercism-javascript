//
// This is only a SKELETON file for the 'Matrix' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Matrix {
  constructor(input) {
    this.input = input.split('\n').map(row => row.split(' ').map(Number));
  }

  get rows() {
    return this.input;
  }

  get columns() {

  const columns = [];
  for (let j = 0; j < this.input[0].length; j++) {  

  const column = [];

  for (let i = 0; i < this.input.length; i++) { 
    column.push(this.input[i][j]);
  }

  columns.push(column);

}
  return columns;
  }
}
