const factorial = function(n) {
	if (!Number.isInteger(n) || n < 0) return;
	return n <= 1 ? 1 : n * factorial(n - 1);
};

