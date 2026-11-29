const permutations = function(arr) {
  if (arr.length <= 1) return [arr];
  
  const result = [];
  
  for (let i = 0; i < arr.length; i++) {
		const firstNum = arr[i];
		
		const remainedNums = arr.slice(0, i).concat(arr.slice(i + 1));
		
		const permutatedNums = permutations(remainedNums);
		
		for (let num of permutatedNums) {
			result.push([firstNum, ...num]);
		}
	}
	return result;
};

