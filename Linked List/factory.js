function node_f(value) {
	return {
						value,
						next: null,
				 }
}

function linkedList_f() {
	let head = null;
	let tail = null;
	
	return {
						append(value) {
							const newNode = node_f(value);
							
							if (!head) {
								head = newNode;
								tail = newNode;
								return;
							}
							
							tail.next = newNode;
							tail = tail.next;
						},
						
						prepend(value) {
							const newNode = node_f(value);
							
							if (!head) {
								head = newNode;
								tail = newNode;
								return;
							}
							
							newNode.next = head;
							head = newNode;
						},
						
						size() {
							let current = head;
							let counter = 0;
							
							while (current) {
								counter++;
								current = current.next;
							}
							
							return counter;
						},
						
						getHead() {
							return head?.value;
						},
						
						getTail() {
							return tail?.value;
						},
						
						at(idx) {
							let current = head;
							let counter = 0;
							
							while (current) {								
								if (counter === idx) return current.value;
								counter++;
								current = current.next;
							}
							
							return;
						},
						
						shift() {
							let current = head;
							
							if (!head) return;
							
							if (head === tail) {
								head = null;
								tail = null;
								return current.value;
							}
							
							head = current.next;
							return current.value;
						},
						
						pop() {
							let current = head;
							
							if (!head) return;
							
							if (head === tail) {
								head = null;
								tail = null;
								return current.value;
							}
							
							while (current) {
								if (current.next === tail) {
									const value = tail.value;
									current.next = null;
									tail = current;
									return value;
								} 
								
								current = current.next;
							}
						},
						
						contains(value) {
							let current = head;
							
							while (current) {
								if (current.value === value) return true;
								current = current.next;
							}
							
							return false;
						},
						
						findIndex(value) {
							let current = head;
							let idx = 0;
							
							while (current) {								
								if (current.value === value) return idx;
								idx++;
								current = current.next;
							}
							
							return -1;
						},
						
						toString() {
							let current = head;
							let list = '';
							
							while(current) {
								list += '( ' + current.value + ' )' + ' -> ';
								current = current.next;
							}
							
							return list + 'null';
						},			
						
						insertAt(idx, ...values) {
							if (!values.length) throw new Error('Missed argument!');
							
							let previous = null;
							let current = head;
							let counter = 0;
							
							while (current || previous || idx === 0) {								
								if (counter === idx) {
									for (let value of values) {
										const newNode = node_f(value);
										if (previous) {
											previous.next = newNode;
											previous = previous.next;
										} else {
											head = newNode;
											previous = newNode;
										}								
									}							
									
									previous.next = current;
									if (!current) tail = previous;
									return 		
								}
								counter++;
								previous = current;
								current = current?.next;
							}
							
							throw new RangeError('Invalid index!');
						},		
						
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
					
					    let previous = head;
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
						},
						
						//~ ------------------------------------------------------------------------
						
						removeAt(idx) {
							let previous = null;
							let current = head;
							let counter = 0;
							
							while (current) {		
								if (counter === idx) {
									if (previous) {
										previous.next = current.next;
										if (!current.next) tail = previous;
										return;
									} else {
										head = current.next;
										if (!head) tail = null;
										return;
									}
								}
													
								counter++;
								previous = current;
								current = current.next;
							}
							
							throw new RangeError('Invalid index!');
						},		
						
						reverse() {
							let previous = null;
							let current = head;
							tail = head;
							
							while (current) {
								const next = current.next;
								current.next = previous;
								previous = current;
								current = next;
							}
							
							head = previous;
						},			
				 }
}
