class Node {
	constructor(value) {
		this.value = value;
		this.left = null;
		this.right = null;
	}
}

class Tree {
	constructor(arr = []) {
		this.root = this.#buildTree(this.#sortedArray(arr));
	}
	
	#sortedArray(arr) {
		return [...new Set(arr)].sort((a,b) => a - b);
	}
	
	#buildTree(arr, start = 0, end = arr.length - 1) {
		if (start > end) return null;
		
		const mid = Math.floor((start + end) / 2);
		const node = new Node(arr[mid]);
		
		node.left = this.#buildTree(arr, start, mid - 1);
		node.right = this.#buildTree(arr, mid + 1, end);
		
		return node;
	}
	
	#removeNode(node, value) {
		if (!node) return null;
		
		if (value < node.value) {
			node.left = this.#removeNode(node.left, value);
			return node;
		}
		
		if (value > node.value) {
			node.right = this.#removeNode(node.right, value);
			return node;
		}
		
		if (!node.left) return node.right;
		if (!node.right) return node.left;
		
		let targetNode = node.right;
		while (targetNode.left) {
			targetNode = targetNode.left;
		}
		
		node.value = targetNode.value;
		node.right = this.#removeNode(node.right, targetNode.value);
		
		return node;
	}
	
	#checkHeight(node) {
		if (!node) return -1;	
		return Math.max(this.#checkHeight(node.left), this.#checkHeight(node.right)) + 1;
	}
	
	#checkBalance(node = this.root) {
		if (!node) return 0;
		
		const leftHeight = this.#checkBalance(node.left);
		if (leftHeight === -1) return -1;
		
		const rightHeight = this.#checkBalance(node.right);
		if (rightHeight === -1) return -1;
		
		if (Math.abs(leftHeight - rightHeight) > 1) return -1;
		
		return Math.max(leftHeight, rightHeight) + 1;
	}
	
	findNode(value, showDepth) {
		let current = this.root;
		let depth = 0; 
		
		while (current) {
			if (current.value === value) return showDepth ? depth : current;
			current = value < current.value ? current.left : current.right;
			depth++;
		}
		
		return showDepth ? -1 : null;
	}
		
	insert(value) {
		const node = new Node(value);
		if (!this.root) { return this.root = node };
		
		let current = this.root;
		while (true) {
			if (value === current.value) return null;
			if (value < current.value) {
				if (!current.left) { return current.left = node };
				current = current.left;
			} else {
				if (!current.right) { return current.right = node };
				current = current.right;
			}
		}
	}
	
	remove(value) {
		return this.root = this.#removeNode(this.root, value);
	}
	
	levelOrder(callback) {
		if (typeof callback !== "function") {
			throw new Error("A callback function is required");
		}
		
		if (!this.root) return;
		
		const queue = [this.root];
		let head = 0;
		
		while (head < queue.length) {
			const current = queue[head++];
			callback(current);
			
			if (current.left) queue.push(current.left);
			if (current.right) queue.push(current.right);
		}
	}
	
	inOrder(callback, node = this.root) {
		if (typeof callback !== "function") {
			throw new Error("A callback function is required");
		}
		if (!node) return;
		
		this.inOrder(callback, node.left);
		callback(node);
		this.inOrder(callback, node.right);
	}
	
	preOrder(callback, node = this.root) {
		if (typeof callback !== "function") {
			throw new Error("A callback function is required");
		}
		if (!node) return;
		
		callback(node);
		this.preOrder(callback, node.left);
		this.preOrder(callback, node.right);
	}
	
	postOrder(callback, node = this.root) {
		if (typeof callback !== "function") {
			throw new Error("A callback function is required");
		}
		if (!node) return;
		
		this.postOrder(callback, node.left);
		this.postOrder(callback, node.right);
		callback(node);
	}
	
	depth(value) {
		return this.findNode(value, true);
	}
	
	height(value = this.root?.value) {
		if (!this.root) return null;
		const node = this.findNode(value);
		return this.#checkHeight(node);
	}
	
	isBalanced() {
		return this.#checkBalance() !== -1;
	}
	
	rebalance() {
		const values = [];
		this.inOrder((node) => values.push(node.value));
		return this.root = this.#buildTree(values);
	}
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}
