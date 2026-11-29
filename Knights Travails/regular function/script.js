function knightMoves(start, end) {
	const moves = [[2,1], [2,-1], [-2,1], [-2,-1], [1,2], [1,-2], [-1,2], [-1,-2]];
	
	const isValid = (x, y) => x >= 0 && x < 8 && y >= 0 && y < 8;
	
	const history = new Map();
	history.set(start.toString(), null);
	const queue = [start];
	let head = 0;
	
	while (head < queue.length) {
		const [currentX, currentY] = queue[head++];
		
		if (currentX === end[0] && currentY === end[1]) {
			const path = [];
			let current = end;
			
			while (current) {
				path.push(current);
				current = history.get(current.toString());
			}
			
			path.reverse();
			
			console.log(`You made it in ${path.length - 1} moves. Here they are:`);
			path.forEach(step => console.log(`[${step}] `));
			return path;
		}
		
		for (const [dx, dy] of moves) {
			const nextX = currentX + dx;
			const nextY = currentY + dy;
			const key = `${nextX},${nextY}`;
			
			if (isValid(nextX, nextY) && !history.has(key)) {
				history.set(key, [currentX, currentY]);
				queue.push([nextX, nextY]);
			}
		}
	}
}
