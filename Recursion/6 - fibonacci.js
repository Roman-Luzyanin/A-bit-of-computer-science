const fibIteration = (n) => {
	if (n < 1 || !Number.isInteger(n)) return [];
	if (n === 1) return [0];
	if (n === 2) return [0,1];
	
	const result = [0,1];

	for (let i = 2; i < n; i++) {
		result.push(result[i-1] + result[i-2]);
	}
	
	return result;
}

const fibRecursion = (n) => {
	if (n < 1 || !Number.isInteger(n)) return [];
	if (n === 1) return [0];
	if (n === 2) return [0,1];

	const arr = fibRecursion(n-1);
	
	arr.push(arr.at(-1) + arr.at(-2));
	
	return arr;
}
