//
// This is only a SKELETON file for the 'Collatz Conjecture' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const steps = (input) => {
  if(input<1)throw new Error('Only positive integers are allowed');

  let count=0;

  while(input !== 1){

    if(input % 2 ==0){
      input=input/2;
      count++;
    }else{
      input=(input*3)+1;
      count++;
    }
  }
  return count;
};
