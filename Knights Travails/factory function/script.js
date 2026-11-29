function makeStep(x, y, parent = null) {
	return {
		x,
		y,
		parent,
		get coords() {
			return [x, y];
		},
		get key() {
			return `${x},${y}`
		},
	};
}

function getBoard(size = 8) {
	return {
		isValidStep(x, y) { 
			return x >= 0 && x < size && y >= 0 && y < size;
		},
	};
}

function getKnight(board) {
	const moves = [[2,1], [2,-1], [-2,1], [-2,-1], [1,2], [1,-2], [-1,2], [-1,-2]];

	function getValidMoves(lastStep) {
		const validMoves = [];
		
		for (const [dx, dy] of moves) {
			const nextX = lastStep.x + dx;
			const nextY = lastStep.y + dy;
			
			if (board.isValidStep(nextX, nextY)) {
				const step = makeStep(nextX, nextY, lastStep);
				validMoves.push(step);
			}
		}
		
		return validMoves;
	}
	
	function getPath(lastStep) {
		const path = [];
		let current = lastStep;
		
		while (current) {
			path.push(current.coords);
			current = current.parent;
		}
		
		return path.reverse();
	}
	
	function findShortestPath(start, end) {
		const firstStep = makeStep(start[0], start[1]);
		const history = new Set([firstStep]);
		const queue = [firstStep];
		let head = 0;
		
		while (head < queue.length) {
			const lastStep = queue[head++];
			
			if (lastStep.x === end[0] && lastStep.y === end[1]) {
				return getPath(lastStep);
			}
			
			for (const nextStep of getValidMoves(lastStep)) {
				if (!history.has(nextStep.key)) {
					history.add(nextStep.key);
					queue.push(nextStep);
				}
			}
		}
		
		return null;
	}
	
	return { findShortestPath }
}

function knightMoves(start, end) {
	const board = getBoard();
	const knight = getKnight(board);
	const path = knight.findShortestPath(start, end);
	
	console.log(`You have made it in ${path.length - 1} moves:`);
	path.forEach(step => console.log(`[${step}] `));
	
	return path;
}
	
