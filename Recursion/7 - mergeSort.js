const merge = (left, right) => {
	const result = [];
	let idxLeft = 0;
	let idxRight = 0;
	
	while (idxLeft < left.length && idxRight < right.length) {
		if (left[idxLeft] < right[idxRight]) {
			result.push(left[idxLeft]);
			idxLeft++;
		} else {
			result.push(right[idxRight]);
			idxRight++;
		}
	}
	
	return result.concat(left.slice(idxLeft), right.slice(idxRight));
}

const mergeSort = arr => {
	if (arr.length <= 1) return arr;
	
	const middle = Math.floor(arr.length / 2);
	
	const left = arr.slice(0, middle);
	const right = arr.slice(middle);
	
	return merge(mergeSort(left), mergeSort(right));
}
