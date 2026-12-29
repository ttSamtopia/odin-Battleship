export default class Ship {
	#hits = 0;

	constructor(length) {
		this.length = length;
		this.pivot = null;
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
