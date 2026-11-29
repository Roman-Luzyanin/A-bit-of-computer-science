function newNode(value) {
	return { value, left: null, right: null };
}

function createTree(array = []) {
	const arr = [...new Set(array)].sort((a,b) => a - b);
	
	function buildTree(arr, start = 0, end = arr.length - 1) {
		if (start > end) return null;
		
		const mid = Math.floor((start + end) / 2);
		const node = newNode(arr[mid]);
		
		node.left = buildTree(arr, start, mid - 1);
		node.right = buildTree(arr, mid + 1, end);
		
		return node;
	}
	
	function removeNode(node, value) {
		if (!node) return null;
		
		if (value < node.value) {
			node.left = removeNode(node.left, value);
			return node;
		}
		
		if (value > node.value) {
			node.right = removeNode(node.right, value);
			return node;
		}
		
		if (!node.left) return node.right;
		if (!node.right) return node.left;
		
		let targetNode = node.right;
		while (targetNode.left) {
			targetNode = targetNode.left;
		}
		
		node.value = targetNode.value;
		node.right = removeNode(node.right, targetNode.value);
		
		return node;
	}
	
	function checkHeight(node) {
		if (!node) return -1;	
		return Math.max(checkHeight(node.left), checkHeight(node.right)) + 1;
	}
	
	function checkBalance(node = tree.root) {
		if (!node) return 0;
		
		const leftHeight = checkBalance(node.left);
		if (leftHeight === -1) return -1;
		
		const rightHeight = checkBalance(node.right);
		if (rightHeight === -1) return -1;
		
		if (Math.abs(leftHeight - rightHeight) > 1) return -1;
		
		return Math.max(leftHeight, rightHeight) + 1;
	}
	
	const tree = {
		root: buildTree(arr),
		
		findNode(value, showDepth) {
			let current = tree.root;
			let depth = 0; 
			
			while (current) {
				if (current.value === value) return showDepth ? depth : current;
				current = value < current.value ? current.left : current.right;
				depth++;
			}
			
			return showDepth ? -1 : null;
		},
		
		insert(value) {
			const node = newNode(value);
			if (!tree.root) { return tree.root = node };
			
			let current = tree.root;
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
		},
		
		remove(value) {
			return tree.root = removeNode(tree.root, value);
		},
		
		levelOrder(callback) {
			if (typeof callback !== "function") {
				throw new Error("A callback function is required");
			}
			if (!node) return;
			
			const queue = [tree.root];
			let head = 0;
			
			while (head < queue.length) {
				const current = queue[head++];
				callback(current);
				
				if (current.left) queue.push(current.left);
				if (current.right) queue.push(current.right);
			}
		},
		
		inOrder(callback, node = tree.root) {
			if (typeof callback !== "function") {
				throw new Error("A callback function is required");
			}
			if (!node) return;
			
			tree.inOrder(callback, node.left);
			callback(node);
			tree.inOrder(callback, node.right);
		},
		
		preOrder(callback, node = tree.root) {
			if (typeof callback !== "function") {
				throw new Error("A callback function is required");
			}
			if (!node) return;
			
			callback(node);
			tree.preOrder(callback, node.left);
			tree.preOrder(callback, node.right);
		},
		
		postOrder(callback, node = tree.root) {
			if (typeof callback !== "function") {
				throw new Error("A callback function is required");
			}
			if (!node) return;
			
			tree.postOrder(callback, node.left);
			tree.postOrder(callback, node.right);
			callback(node);
		},
		
		depth(value) {
			return tree.findNode(value, true);
		},
		
		height(value = tree.root?.value) {
			if (!tree.root) return null;
			const node = tree.findNode(value);
			return checkHeight(node);
		},
		
		isBalanced() {
			return checkBalance() !== -1;
		},
		
		rebalance() {
			const values = [];
			tree.inOrder((node) => values.push(node.value));
			return tree.root = buildTree(values);
		},
	};
	
	return tree;
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}
