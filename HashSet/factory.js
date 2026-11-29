function hashSet() {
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
		const keys = getKeys();
		capacity = capacity * 2;
		storage = Array.from({length: capacity}, () => []);
		size = 0;
		
		for (const key of keys) {
			const idx = hash(key);
			storage[idx].push(key);
			size++;
		}
	}
	
	function setKey(key) {
		const idx = hash(key);
		const cell = storage[idx];
		
		if (cell.includes(key)) return;
		
		cell.push(key);
		size++;
		
		if (size >= capacity * loadFactor) resize();
	}
	
	function hasKey(key) {
		const idx = hash(key);
		return storage[idx].includes(key);
	}
	
	function removeKey(key) {
		const idx = hash(key);
		const cell = storage[idx];
		const keyIdx = cell.indexOf(key);
		
		if (keyIdx !== -1) {
			cell.splice(keyIdx, 1);
			size--;
			return true;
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
		return storage.flat();
	}
	
	function getStorage() { return storage }
	
	return {
		setKey,
		hasKey,
		removeKey,
		getLength,
		clear,
		getKeys,
		getStorage
	}
}
