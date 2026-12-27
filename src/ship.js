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
		return this.#hits >= this.length;
	}
}
