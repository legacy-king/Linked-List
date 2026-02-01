 class Node {
    constructor(value = null) {
        this.value = value;
        this.nextNode = null;
    }
}

class LinkedList {  // ← Capitalize class names (convention)
    constructor() {
        this.headNode = null;
        this.length = 0;
    }
    
    append(value) {
        const newNode = new Node(value);
        
        if (!this.headNode) {  // ✅ Fixed typo
            this.headNode = newNode;
        } else {
            let current = this.headNode;
            while (current.nextNode) {
                current = current.nextNode;
            }
            current.nextNode = newNode;
        }
        this.length++;
    }
    
    prepend(value) { 
        const newNode = new Node(value);
        newNode.nextNode = this.headNode;
        this.headNode = newNode;
        this.length++;
    }
    
    size() {
        return this.length;
    }
    
    head() {
        return this.headNode ? this.headNode.value : undefined;
    }
    
    tail() {
        if (!this.headNode) return undefined;
        
        let current = this.headNode;
        while (current.nextNode) {
            current = current.nextNode;
        }
        return current.value;
    }
    
    at(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }
        
        let current = this.headNode;
        for (let i = 0; i < index; i++) {
            current = current.nextNode;
        }
        return current.value;
    }
    
    pop() {  // ✅ lowercase
        if (!this.headNode) return undefined;
        
        const value = this.headNode.value;
        this.headNode = this.headNode.nextNode;
        this.length--;
        
        return value;
    }
    
    contains(value) {
        let current = this.headNode;
        
        while (current) {
            if (current.value === value) return true;
            current = current.nextNode;
        }
        return false;
    }
    
    findIndex(value) {
        let current = this.headNode;
        let index = 0;
        
        while (current) {
            if (current.value === value) return index;
            current = current.nextNode;
            index++;
        }
        return -1;
    }
    
    toString() {
        if (!this.headNode) return '';
        
        let result = '';
        let current = this.headNode;
        
        while (current) {
            result += `( ${current.value} ) -> `;  // Added spaces for readability
            current = current.nextNode;
        }
        return result + 'null';
    }
    
    insertAt(index, ...values) {  // ✅ Note: ...values (rest parameter)
        if (index < 0 || index > this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        
        if (values.length === 0) return;  // ✅ Check values array length
        
        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                this.prepend(values[i]);  // ✅ values[i], not value[i]
            }
            return;
        }
        
        let current = this.headNode;
        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode;
        }
        
        for (const val of values) {  // ✅ Different variable name
            const newNode = new Node(val);
            newNode.nextNode = current.nextNode;
            current.nextNode = newNode;
            current = newNode;
            this.length++;
        }
    }
    
    removeAt(index) {
        if (index < 0 || index >= this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        
        if (index === 0) { 
            return this.pop();  // ✅ lowercase
        }
        
        let current = this.headNode;
        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode;
        }
        
        const removed = current.nextNode;
        current.nextNode = removed.nextNode;
        this.length--;
        
        return removed.value;
    }
}

export { LinkedList, Node };  // ✅ Export capitalized class name