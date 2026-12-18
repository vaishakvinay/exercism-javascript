//
// This is only a SKELETON file for the 'Clock' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Clock {
  constructor(hour="00",minute="00") {
    this.hour=hour;
    this.minute=minute;
  }

  toString() {
    let result='';
    let newHour='';
    let newMinute='';

    if (String(this.minute).length === 1) {
    newMinute = '0' + String(this.minute);
    } else {
    newMinute = String(this.minute);
    }    
    if (this.minute >= 60) {
    this.hour += Math.floor(this.minute / 60);
    newMinute = String(this.minute % 60).padStart(2, '0');
    }
    if (this.minute < 0) {
    this.hour += Math.floor(this.minute / 60);
    newMinute = ((this.minute % 60) + 60) % 60;
    newMinute = String(newMinute).padStart(2, '0');
    }

    if (this.hour > 12) {
      newHour = String(this.hour % 12);
    } else {
      newHour = String(this.hour);
    }

    if (Number(newHour) < 10) {
      newHour = '0' + newHour;
    }

    if (this.hour < 0) {
    newHour = ((this.hour % 24) + 24) % 24;
    newHour = String(newHour).padStart(2, '0');
    }
    return result=`${newHour}:${newMinute}`;

  }

  plus(input) {
    let result='';
    let newHour='';
    let newMinute='';
    if((this.minute +input)<=59){
    newMinute =String(this.minute +input).padStart(2, '0');
    newHour = String(this.hour).padStart(2, '0');
    }else{
    newMinute=String((this.minute +input) % 60).padStart(2, '0');
    newHour =this.hour + Math.floor((this.minute +input) / 60);
    newHour = ((newHour % 24) + 24) % 24;
    newHour = String(newHour).padStart(2, '0');
    }
    return result=`${newHour}:${newMinute}`;
  }

  minus(input) {
    let result='';
    let newHour='';
    let newMinute='';
    
    newHour=Math.floor(((this.hour*60 +this.minute)-input)/60);
    newHour = ((newHour % 24) + 24) % 24;
    newHour = String(newHour).padStart(2, '0');
    newMinute=((this.hour*60 +this.minute)-input) % 60;
    newMinute = ((newMinute % 60) + 60) % 60;
    newMinute =String(newMinute).padStart(2, '0');


    return result=`${newHour}:${newMinute}`;
  }

  equals(otherClock) {

  const time1 = ((this.hour * 60 + this.minute) % 24 + 24) % 24;
  const time2 = ((otherClock.hour * 60 + otherClock.minute) % 24 + 24) % 24;

  return time1 === time2;
  }
}
