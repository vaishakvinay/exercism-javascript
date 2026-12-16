//
// This is only a SKELETON file for the 'Grade School' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class GradeSchool {

  constructor() {
    this.students = {};
  }

  roster() {
    return Object.keys(this.students).sort((a, b) => {
    return this.students[a] - this.students[b] || a.localeCompare(b);
  });
  }

  add(name,grade) {
    if (this.students[name] === undefined) {
    this.students[name] = grade;
    return true;
  }
  return false;
}

  grade(grade) {
     return Object.keys(this.students)
  .filter(name => this.students[name] === grade)
  .sort();
  }
}
