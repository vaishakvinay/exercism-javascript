//
// This is only a SKELETON file for the 'Meetup' exercise. It's been provided as a
// convenience to get you started writing code faster.
//
const days = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

export const meetup = (year, month, week, dayOfWeek) => {
  let count = 0;
  let lastDate;

  for (let date = 1; date <= 31; date++) {
    const currentDate = new Date(year, month - 1, date);
    if (currentDate.getMonth() !== month - 1) {
    break;
    }

    if (currentDate.getDay() === days[dayOfWeek]) {
      count++;
      lastDate = currentDate;
    if (week === 'first' && count === 1) {
      return currentDate;
    }

    if (week === 'second' && count === 2) {
      return currentDate;
    }

    if (week === 'third' && count === 3) {
      return currentDate;
    }

    if (week === 'fourth' && count === 4) {
      return currentDate;
    }
    if (week === 'teenth' && date >= 13 && date <= 19) {
      return currentDate;
    }
    }

  }
    if (week === 'last') {
    return lastDate;
    }

};
