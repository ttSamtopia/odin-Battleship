let selectedShip = null;
let isDraggingShip = false;

export function getSelectedShip() {
	return selectedShip;
}

export function clearSelection() {
	selectedShip = null;
}

export function setUpPlacement(playerBoard, getGameboard, isStarted, render) {
	playerBoard.addEventListener("click", (event) => {
		const { row, col } = event.target.dataset;
		if (isStarted() || row === undefined || col === undefined) return;
		selectedShip = getGameboard().getShipAt(Number(row), Number(col));
		render();
	});

	document.addEventListener("keydown", (event) => {
		if (event.key.toLowerCase() !== "r" || event.ctrlKey || event.metaKey) {
			return;
		}
		const cell = playerBoard.querySelector(".selected");
		if (cell === null) return;
		const { row, col } = cell.dataset;
		if (getGameboard().rotateShip(Number(row), Number(col))) {
			render();
		}
	});

	playerBoard.addEventListener("dragstart", (event) => {
		isDraggingShip = true;
		event.dataTransfer.setData(
			"text/plain",
			JSON.stringify(event.target.dataset),
		);

		const { row, col } = event.target.dataset;
		const ship = getGameboard().getShipAt(Number(row), Number(col));
		playerBoard.querySelectorAll(".cell").forEach((cell) => {
			const { row, col } = cell.dataset;
			if (getGameboard().getShipAt(Number(row), Number(col)) === ship) {
				cell.classList.add("dragging");
			}
		});
	});

	playerBoard.addEventListener("dragover", (event) => {
		event.preventDefault();
	});

	playerBoard.addEventListener("dragenter", (event) => {
		if (!isDraggingShip || !event.target.classList.contains("cell")) return;
		event.target.classList.add("drop-target");
	});

	playerBoard.addEventListener("dragleave", (event) => {
		event.target.classList.remove("drop-target");
	});

	playerBoard.addEventListener("dragend", () => {
		isDraggingShip = false;
		playerBoard.querySelectorAll(".dragging").forEach((cell) => {
			cell.classList.remove("dragging");
		});
		const cell = playerBoard.querySelector(".drop-target");
		if (cell !== null) cell.classList.remove("drop-target");
	});

	playerBoard.addEventListener("drop", (event) => {
		event.preventDefault();
		if (!isDraggingShip) return;
		isDraggingShip = false;
		if (isStarted()) return;
		const { row: newRow, col: newCol } = event.target.dataset;
		const { row: oldRow, col: oldCol } = JSON.parse(
			event.dataTransfer.getData("text/plain"),
		);
		if (!newRow || !newCol || !oldRow || !oldCol) {
			return false;
		}
		if (
			getGameboard().moveShip(
				Number(oldRow),
				Number(oldCol),
				Number(newRow),
				Number(newCol),
			)
		) {
			render();
		}
	});
}
