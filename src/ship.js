export default class Ship {
	#hits = 0;

	constructor(length) {
		this.length = length;
	}

	get hits() {
		return this.#hits;
	}

	hit() {
		this.#hits++;
	}

	isSunk() {
		if (this.#hits >= this.length) return true;
		else return false;
	}
}
