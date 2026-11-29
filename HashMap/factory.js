function hashMap() {
	const loadFactor = 0.75;
	let capacity = 16;
	let storage = Array.from({length: capacity}, () => []);
	let size = 0;
	
	function hash(key) {
	  let hashCode = 0;
	
	  for (let i = 0; i < key.length; i++) {
	    hashCode = (hashCode * 31 + key.charCodeAt(i)) % capacity;
	  }
	
	  return hashCode;
	}
	
	function resize() {
		const entries = getEntries();
		capacity = capacity * 2;
		storage = Array.from({length: capacity}, () => []);
		size = 0;
		
		for (const [key, value] of entries) {
			const idx = hash(key);
			storage[idx].push([key, value]);
			size++;
		}
	}
	
	function setEntry(key, value) {
			const idx = hash(key);
			const cell = storage[idx];
			
			for (let i = 0; i < cell.length; i++) {
				if (cell[i][0] === key) {
					cell[i][1] = value;	
					return;
				}
			}
			
			cell.push([key, value]);
			size++;
			
			if (size >= capacity * loadFactor) resize();
	}
	
	function getValue(key) {
		const idx = hash(key);
		const cell = storage[idx];
		
		for (let [k, value] of cell) {
			if (k === key) return value;
		}
	}
	
	function hasKey(key) {
		const idx = hash(key);
		const cell = storage[idx];
		
		for (let [k] of cell) {
			if (k === key) return true;
		}
		
		return false;
	}
	
	function removeEntry(key) {
		const idx = hash(key);
		const cell = storage[idx];
		
		for (let i = 0; i < cell.length; i++) {
			if (cell[i][0] === key) {
				cell.splice(i, 1);
				size--;
				return true;
			}
		}
		
		return false;
	}
	
	function getLength() {
		return size;
	}
	
	function clear() {
		capacity = 16;
		size = 0;
		storage = Array.from({length: capacity}, () => []);
	}
	
	function getKeys() {
		const result = [];
		
		for (const cell of storage) {
			for (const [key] of cell) {
				result.push(key);
			}
		}
		
		return result;
	}
	
	function getValues() {
		const result = [];
		
		for (const cell of storage) {
			for (const [, value] of cell) {
				result.push(value);
			}
		}
		
		return result;
	}
	
	function getEntries() {
		const result = [];
		
		for (const cell of storage) {
			for (const item of cell) {
				result.push(item);
			}
		}
		
		return result;
	}
	
	function getStorage() {return storage}
	
	return {
		setEntry,
		getValue,
		hasKey,
		removeEntry,
		getLength,
		clear,
		getKeys,
		getValues,
		getEntries,
		getStorage,
	}
}
