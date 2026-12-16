//
// This is only a SKELETON file for the 'Bank Account' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class BankAccount {
  constructor() {
  this.amount = 0;
  this.isOpen = false;
    
  }

  open() {
  if (this.isOpen === true) {
    throw new ValueError();
  } else {
    this.isOpen = true;
    return this.amount = 0;
  }
}

  close() {
  if (this.isOpen === false) {
    throw new ValueError();
  } else {
    return this.isOpen = false;
  }
  }

  deposit(amount) {
    if (this.isOpen === false ||  amount < 0 ) {
    throw new ValueError();
  }

  return this.amount += amount;
  }
  withdraw(amount) {
    if (this.isOpen === false || amount > this.amount ||amount < 0) {
    throw new ValueError();
  }

  return this.amount -= amount;
  
  }

  get balance() {
  if (this.isOpen === false ) {
    throw new ValueError();
  }
  else{
    return this.amount;
  }
}
}

export class ValueError extends Error {
  constructor() {
    super('Bank account error');
  }
}
