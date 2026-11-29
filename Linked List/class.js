class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class LinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
	}
	
	append(value) {
		const newNode = new Node(value);
		
		if(!this.head) {
			this.head = newNode;
			this.tail = newNode;
			return;
		}
		
		this.tail.next = newNode;
		this.tail = newNode;
	}
	
	prepend(value) {
		const newNode = new Node(value);
		
		if(!this.head) {
			this.head = newNode;
			this.tail = newNode;
			return;
		}
		
		newNode.next = this.head;
		this.head = newNode;
	}
	
	size() {
		let current = this.head;
		let counter = 0;
		
		while (current) {
			counter++;
			current = current.next;
		}
		
		return counter;
	}
	
	getHead() {
		return this.head?.value;
	}
	
	getTail() {
		return this.tail?.value;
	}
	
	at(idx) {
		let current = this.head;
		let counter = 0;
		
		while (current) {								
			if (counter === idx) return current.value;
			counter++;
			current = current.next;
		}
		
		return;
	}
	
	shift() {
		let current = this.head;
		
		if (!this.head) return;
		
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
			return current.value;
		}
		
		this.head = current.next;
		return current.value;
	}
	
	pop() {
		let current = this.head;
		
		if (!this.head) return;
		
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
			return current.value;
		}
		
		while (current) {
			if (current.next === this.tail) {
				const value = this.tail.value;
				current.next = null;
				this.tail = current;
				return value;
			} 
			
			current = current.next;
		}
	}
	
	contains(value) {
		let current = this.head;
		
		while (current) {
			if (current.value === value) return true;
			current = current.next;
		}
		
		return false;
	}
	
	findIndex(value) {
		let current = this.head;
		let idx = 0;
		
		while (current) {								
			if (current.value === value) return idx;
			idx++;
			current = current.next;
		}
		
		return -1;
	}
	
	toString() {
		let current = this.head;
		let list = '';
		
		while (current) {
			list += '( ' + current.value + ' )' + ' -> ';
			current = current.next;
		}

		return list + 'null';
	}
	
	insertAt(idx, ...values) {
		if (!values.length) throw new Error('Missed argument!');
		
		let previous = null;
		let current = this.head;
		let counter = 0;
		
		while (current || previous || idx === 0) {								
			if (counter === idx) {
				for (let value of values) {
					const newNode = node_f(value);
					if (previous) {
						previous.next = newNode;
						previous = previous.next;
					} else {
						this.head = newNode;
						previous = newNode;
					}								
				}							
				
				previous.next = current;
				if (!current) this.tail = previous;
				return 		
			}
			counter++;
			previous = current;
			current = current?.next;
		}
		
		throw new RangeError('Invalid index!');
	}
	
	//~ -------------------------alternative--------------------------------
						
	insertAt_alternative(idx, ...values) {
    if (idx < 0 || idx > this.size()) {
        throw new RangeError('Index not in the range!');
    }

    if (values.length === 0) return;

    if (idx === 0) {
        for (let i = values.length - 1; i >= 0; i--) {
            this.prepend(values[i]);
        }
        return;
    }

    if (idx === this.size()) {
        values.forEach(value => this.append(value));
        return;
    }

    let previous = this.head;
    let counter = 0;

    while (counter < idx - 1) {
        previous = previous.next;
        counter++;
    }

    let current = previous.next;

    for (let value of values) {
        const newNode = node_f(value);
        previous.next = newNode;
        previous = newNode;
    }

    previous.next = current;
	}
	
	//~ ------------------------------------------------------------------------
	
	removeAt(idx) {
		let previous = null;
		let current = this.head;
		let counter = 0;
		
		while (current) {		
			if (counter === idx) {
				if (previous) {
					previous.next = current.next;
					if (!current.next) this.tail = previous;
					return;
				} else {
					this.head = current.next;
					if (!this.head) this.tail = null;
					return;
				}
			}
								
			counter++;
			previous = current;
			current = current.next;
		}
		
		throw new RangeError('Invalid index!');
	}
	
	reverse() {
		let previous = null;
		let current = this.head;
		this.tail = this.head;
		
		while (current) {
			const next = current.next;
			current.next = previous;
			previous = current;
			current = next;
		}
		
		this.head = previous;
	}
}
