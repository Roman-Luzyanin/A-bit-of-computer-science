class HashSet {
	#loadFactor;
	#capacity;
	#storage;
	#size;
	
	constructor() {
		this.#loadFactor = 0.75;
		this.#capacity = 16;
		this.#storage = Array.from({length: this.#capacity}, () => []);
		this.#size = 0;
	}
	
	#hash(key) {
	  let hashCode = 0;
	
	  for (let i = 0; i < key.length; i++) {
	    hashCode = (hashCode * 31 + key.charCodeAt(i)) % this.#capacity;
	  }
	
	  return hashCode;
	}
	
	#resize() {
		const keys = this.getKeys();
		this.#capacity = this.#capacity * 2;
		this.#storage = Array.from({length: this.#capacity}, () => []);
		this.#size = 0;
		
		for (const key of keys) {
			const idx = this.#hash(key);
			this.#storage[idx].push(key);
			this.#size++;
		}
	}
	
	setKey(key) {
			const idx = this.#hash(key);
			const cell = this.#storage[idx];
			
			if (cell.includes(key)) return;
			
			cell.push(key);
			this.#size++;
			
			if (this.#size >= this.#capacity * this.#loadFactor) this.#resize();
	}
	
	hasKey(key) {
		const idx = this.#hash(key);
		return this.#storage[idx].includes(key);
	}
	
	removeKey(key) {
		const idx = this.#hash(key);
		const cell = this.#storage[idx];
		const keyIdx = cell.indexOf(key);
		
		if (keyIdx !== -1) {
			cell.splice(keyIdx, 1);
			this.#size--;
			return true;
		}
		
		return false;
	}
	
	getLength() {
		return this.#size;
	}
	
	clear() {
		this.#capacity = 16;
		this.#size = 0;
		this.#storage = Array.from({length: this.#capacity}, () => []);
	}
	
	getKeys() {
		return this.#storage.flat();
	}
	
	getStorage() { return this.#storage }
}
