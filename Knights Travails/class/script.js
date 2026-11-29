class Step {
	constructor(x, y, parent = null) {
		this.x = x;
		this.y = y;
		this.parent = parent;
	}
	
	get coords() {
		return [this.x, this.y];
	}
	
	get key() {
		return `${this.x}${this.y}`;
	}
}

class Board {
	constructor(size = 8) {
		this.size = size;
	}
	
	isValidMove = (x, y) => x >= 0 && x < this.size &&
													y >= 0 && y < this.size;
}

class Knight {
	constructor(board) {
		this.board = board;
		this.moves = [[2,1], [2,-1], [-2,1], [-2,-1], [1,2], [1,-2], [-1,2], [-1,-2]];
	}
	
	#getValidMoves(square) {
		const validMoves = [];
		
		for (const [dx, dy] of this.moves) {
			const nextX = square.x + dx;
			const nextY = square.y + dy;
			
			if (this.board.isValidMove(nextX, nextY)) {
				const step = new Step(nextX, nextY, square);
				validMoves.push(step);
			}
		}
		
		return validMoves;
	}
	
	#getPath(lastStep) {
		const path = [];
		let current = lastStep;
		
		while (current) {
			path.push(current.coords);
			current = current.parent;
		}
		
		return path.reverse();
	}
	
	getShortestPath(start, end) {
		const firstStep = new Step(start[0], start[1]);
		const history = new Set([firstStep.key]);
		const queue = [firstStep];
		let head = 0;
		
		while (head < queue.length) {
			const lastStep = queue[head++];
			
			if (lastStep.x === end[0] && lastStep.y === end[1]) {
				return this.#getPath(lastStep);
			}
			
			for (const nextStep of this.#getValidMoves(lastStep)) {
				if (!history.has(nextStep.key)) {
					history.add(nextStep.key);
					queue.push(nextStep);
				}
			}
		}
		
		return null;
	}
}

function knightMoves(start, end) {
	const board = new Board();
	const knight = new Knight(board);
	const path = knight.getShortestPath(start, end);
	
	console.log(`You have made it in ${path.length - 1} moves:`);
	path.forEach(step => console.log(`[${step}] `));
	
	return path;
}
