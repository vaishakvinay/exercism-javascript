//
// This is only a SKELETON file for the 'Sublist' exercise. It's been provided as a
// convenience to get you started writing code faster.
//


export class List {
  constructor(list = []) {
    this.list = list;
  }

  compare(otherList) {
    
    if (
      this.list.length === otherList.list.length &&
      this.list.every((value, index) => value === otherList.list[index])
    ) {
      return 'EQUAL';
    }

    
    if (this.list.length === 0) {
      return 'SUBLIST';
    }

    
    if (otherList.list.length === 0) {
      return 'SUPERLIST';
    }

    for (let i = 0;i <= otherList.list.length - this.list.length;i++) {
      const section = otherList.list.slice(i, i + this.list.length);

      if (
        section.every((value, index) => value === this.list[index])
      ) {
        return 'SUBLIST';
      }
    }

  
    for (let i = 0;i <= this.list.length - otherList.list.length;i++) {
      const section = this.list.slice(i, i + otherList.list.length);

      if (
        section.every((value, index) => value === otherList.list[index])
      ) {
        return 'SUPERLIST';
      }
    }

    return 'UNEQUAL';
  }
}
