//
// This is only a SKELETON file for the 'List Ops' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class List {
  constructor(values=[]) {
    this.values=values;
  }

  append(otherlist) {
    for (const elements of otherlist.values){this.values.push(elements);}
    return this;
  }

  concat(otherlists) {
    
  
  for (const otherlist of otherlists.values) {
    for (const element of otherlist.values) {
      this.values.push(element);
    }
  }
  return this;
    }


  filter(callback) {
    let result=[];
    for (const element of this.values){
      if(callback(element)){
        result.push(element);
      }
    }
    return new List(result);
  }

  map(callback) {
    let result=[];
    for (const element of this.values){
    result.push(callback(element));
    }
    return new List(result);
  }

  length() {
    let count=0;
    for (const element of this.values){
    count++
    }
   return count;
  }

foldl(callback, initialValue) {
  let result = initialValue;

  for (const element of this.values) {
    result = callback(result, element);
  }

  return result;
}

  foldr(callback, initialValue) {
  let result = initialValue;

  for (let i = this.values.length - 1; i >= 0; i--) {
    result = callback(result, this.values[i]);
  }

  return result;
  }

  reverse() {
    let result=[];
    for (const elements of this.values){result.unshift(elements);}
    return new List(result);
  }
}
