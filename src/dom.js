function isListed(shots, row, col) {
	return shots.some(([r, c]) => r === row && c === col);
}

export default function renderBoard(container, gameboard) {
	container.textContent = "";
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			const cell = document.createElement("div");
			cell.classList.add("cell");
			cell.dataset.row = row;
			cell.dataset.col = col;
			if (isListed(gameboard.hits, row, col)) {
				cell.classList.add("hit");
			} else if (isListed(gameboard.misses, row, col)) {
				cell.classList.add("miss");
			} else if (gameboard.getShipAt(row, col) !== null) {
				cell.classList.add("ship");
			}
			container.appendChild(cell);
		}
	}
}
