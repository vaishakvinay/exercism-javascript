//
// This is only a SKELETON file for the 'Complex Numbers' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class ComplexNumber {
  constructor(realNum,imaginaryNum) {
    this.realNum=realNum;
    this.imaginaryNum=imaginaryNum;
   
  }

  get real() {
    return this.realNum;
  }

  get imag() {
    return this.imaginaryNum;
  }

  add(other) {
    return new ComplexNumber(
    this.realNum + other.real,
    this.imaginaryNum + other.imag
  );
    
  }

  sub(other) {
    return new ComplexNumber(
    this.realNum - other.real,
    this.imaginaryNum - other.imag
  );
  }

  div(other) {
    return new ComplexNumber(
    ((this.realNum * other.real + this.imaginaryNum * other.imag) / (other.real**2 + other.imag**2)),
    ((this.imaginaryNum * other.real - this.realNum * other.imag) / (other.real**2 + other.imag**2))
  );
  }

  mul(other) {
    return new ComplexNumber(
    (this.realNum * other.real - this.imaginaryNum * other.imag) ,
    (this.imaginaryNum * other.real + this.realNum * other.imag)
  );
    
  }

  get abs() {
    return Math.sqrt(this.realNum**2 + this.imaginaryNum**2);
  }

  get conj() {
    return new ComplexNumber(this.realNum ,this.imaginaryNum === 0 ? 0 : -this.imaginaryNum);
  }

  get exp() {
   return  new ComplexNumber(Math.exp(this.realNum)* Math.cos(this.imaginaryNum),
   Math.exp(this.realNum) * Math.sin(this.imaginaryNum));
  }
}
