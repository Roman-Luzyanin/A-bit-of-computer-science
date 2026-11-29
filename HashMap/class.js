class HashMap {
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
		const entries = this.getEntries();
		this.#capacity = this.#capacity * 2;
		this.#storage = Array.from({length: this.#capacity}, () => []);
		this.#size = 0;
		
		for (const [key, value] of entries) {
			const idx = this.#hash(key);
			this.#storage[idx].push([key, value]);
			this.#size++;
		}
	}
	
	setEntry(key, value) {
			const idx = this.#hash(key);
			const cell = this.#storage[idx];
			
			for (let i = 0; i < cell.length; i++) {
				if (cell[i][0] === key) {
					cell[i][1] = value;	
					return;
				}
			}
			
			cell.push([key, value]);
			this.#size++;
			
			if (this.#size >= this.#capacity * this.#loadFactor) this.#resize();
	}
	
	getValue(key) {
		const idx = this.#hash(key);
		const cell = this.#storage[idx];
		
		for (let [k, value] of cell) {
			if (k === key) return value;
		}
	}
	
	hasKey(key) {
		const idx = this.#hash(key);
		const cell = this.#storage[idx];
		
		for (let [k] of cell) {
			if (k === key) return true;
		}
		
		return false;
	}
	
	removeEntry(key) {
		const idx = this.#hash(key);
		const cell = this.#storage[idx];
		
		for (let i = 0; i < cell.length; i++) {
			if (cell[i][0] === key) {
				cell.splice(i, 1);
				this.#size--;
				return true;
			}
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
		const result = [];
		
		for (const cell of this.#storage) {
			for (const [key] of cell) {
				result.push(key);
			}
		}
		
		return result;
	}
	
	getValues() {
		const result = [];
		
		for (const cell of this.#storage) {
			for (const [, value] of cell) {
				result.push(value);
			}
		}
		
		return result;
	}
	
	getEntries() {
		const result = [];
		
		for (const cell of this.#storage) {
			for (const item of cell) {
				result.push(item);
			}
		}
		
		return result;
	}
	
	getStorage() {return this.#storage}
}
