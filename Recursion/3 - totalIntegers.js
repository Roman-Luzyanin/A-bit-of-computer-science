isObject = val => typeof val === 'object' && val !== null;

const totalIntegers = function (obj) {
  if (!isObject(obj)) return;
  
  let count = 0;

  for (let val of Object.values(obj)) {
    if (Number.isInteger(val)) {
      count++;
      
    } else if (isObject(val)) {
      count += totalIntegers(val);
    }
  }
  return count;
};

