const pascal = function(n) {
  if (n === 1) return [1];
  
  let prevRow = pascal(n-1);
  prevRow = [0, ...prevRow, 0];
  
  const lastRow = [];
  for (let i = 0; i < prevRow.length - 1; i++) {
		lastRow.push(prevRow[i] + prevRow[i + 1]);
	}
  
  return lastRow;
};
  
