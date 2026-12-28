//
// This is only a SKELETON file for the 'Simple Cipher' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

import { skip } from "node:test";

export class Cipher {
  constructor(akey) {
   if (akey !== undefined) {
    this.akey=akey;
    } else {
    let bkey='';

    while(bkey.length < 100){

     bkey += String.fromCharCode(Math.floor(Math.random() * 26) + 97);
    }
    this.akey=bkey;
    }
  }

  encode(plaintext) {
  let newKey = this.akey;

  while (newKey.length < plaintext.length) {
    newKey += this.akey;
  }

  newKey = newKey.slice(0, plaintext.length);

    let newPlaintex = [...plaintext].map(letter => {
    return letter.charCodeAt(0) - 'a'.charCodeAt(0);
    });
  
    let keyNumbers = [...newKey].map(key => {
      return key.charCodeAt(0) - 'a'.charCodeAt(0);
    });

    let encodedNumbers = newPlaintex.map((el, i) => {
    return (el + keyNumbers[i]) % 26;
    });
    return encodedNumbers.map(num => String.fromCharCode(num + 97)).join('');

  }

  decode(ciphertext) { 

  let newKey = this.akey;

  while (newKey.length < ciphertext.length) {
    newKey += this.akey;
  }

  newKey = newKey.slice(0, ciphertext.length);

    let newCiphertex = [...ciphertext].map(letter => {
    return letter.charCodeAt(0) - 'a'.charCodeAt(0);
    });
  
    let keyNumbers = [...newKey].map(key => {
      return key.charCodeAt(0) - 'a'.charCodeAt(0);
    });

    let decodedNumbers = newCiphertex.map((el, i) => {
    return (el - keyNumbers[i] + 26) % 26;
    });
    return decodedNumbers.map(num => String.fromCharCode(num + 97)).join('');

  
    
  }

  get key() {
   return this.akey;
  }
}
