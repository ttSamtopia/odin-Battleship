const modeButtons = document.querySelector("#mode");
const namesForm = document.querySelector("#names");
const game = document.querySelector("#game");
const cover = document.querySelector("#cover");
const coverText = document.querySelector("#cover-text");
const message = document.querySelector("#message");
const hint = document.querySelector("#hint");
const ownHeading = document.querySelector("#own-heading");
const enemyHeading = document.querySelector("#enemy-heading");
const shuffleButton = document.querySelector("#shuffle");
const startButton = document.querySelector("#start");

export function showNameForm() {
	modeButtons.classList.add("hidden");
	namesForm.classList.remove("hidden");
}

export function showGame() {
	modeButtons.classList.add("hidden");
	namesForm.classList.add("hidden");
	cover.classList.add("hidden");
	game.classList.remove("hidden");
}

export function showCoverScreen(name) {
	coverText.textContent = `Pass the device to ${name}`;
	game.classList.add("hidden");
	cover.classList.remove("hidden");
}

export function isCoverShown() {
	return !cover.classList.contains("hidden");
}

export function showMessage(text) {
	message.textContent = text;
}

export function showNames(ownName, enemyName) {
	ownHeading.textContent = `${ownName}'s board`;
	enemyHeading.textContent = `${enemyName}'s board`;
}

export function lockPlacement() {
	hint.textContent = "";
	shuffleButton.setAttribute("disabled", "");
	startButton.setAttribute("disabled", "");
}

export function renderBoard(
	container,
	gameboard,
	showShips,
	selectedShip,
	isDraggable,
) {
	container.textContent = "";
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			const cell = document.createElement("div");
			cell.classList.add("cell");
			cell.dataset.row = row;
			cell.dataset.col = col;
			if (gameboard.isHit(row, col)) {
				cell.classList.add("hit");
			} else if (gameboard.isMiss(row, col)) {
				cell.classList.add("miss");
			} else if (showShips && gameboard.getShipAt(row, col) !== null) {
				cell.classList.add("ship");
				cell.draggable = isDraggable;
				if (gameboard.getShipAt(row, col) === selectedShip) {
					cell.classList.add("selected");
				}
			}
			container.appendChild(cell);
		}
	}
}
