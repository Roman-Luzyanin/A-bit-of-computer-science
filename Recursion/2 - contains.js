let isObject = val => typeof val === 'object' && val !== null && !Array.isArray(val);

const contains = function(obj, check) {
	if (!isObject(obj)) return Object.is(obj, check);
	
	for (let val of Object.values(obj)) {
		if(contains(val, check)) return true;
	}
  return false;
};

