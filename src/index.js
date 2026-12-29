import { Player, ComputerPlayer } from "./player.js";
import renderBoard from "./dom.js";
import Gameboard from "./gameboard.js";

const fleetLengths = [5, 4, 3, 3, 2];

let current = new Player("You");
let opponent = null;
let isTwoPlayer = false;
current.gameboard.placeShipsRandomly(fleetLengths);

const shuffleButton = document.querySelector("#shuffle");
const startButton = document.querySelector("#start");
const playerBoard = document.querySelector("#player-board");
const enemyBoard = document.querySelector("#enemy-board");
const message = document.querySelector("#message");
const hint = document.querySelector("#hint");
const modeButtons = document.querySelector("#mode");
const computerButton = document.querySelector("#vs-computer");
const twoPlayerButton = document.querySelector("#two-players");
const namesForm = document.querySelector("#names");
const nameOne = document.querySelector("#name-one");
const nameTwo = document.querySelector("#name-two");
const game = document.querySelector("#game");
const ownHeading = document.querySelector("#own-heading");
const enemyHeading = document.querySelector("#enemy-heading");
const cover = document.querySelector("#cover");
const coverText = document.querySelector("#cover-text");
const readyButton = document.querySelector("#ready");

let selectedShip = null;
let isDraggingShip = false;
let hasStarted = false;
let isSecondPlacement = false;
let canEndTurn = false;
let isEnterHeld = false;

function renderBoards() {
	if (isTwoPlayer) {
		ownHeading.textContent = `${current.name}'s board`;
		enemyHeading.textContent = `${opponent.name}'s board`;
	}
	renderBoard(
		playerBoard,
		current.gameboard,
		true,
		selectedShip,
		!hasStarted,
	);
	renderBoard(enemyBoard, opponent.gameboard, false);
}

let isPlayerTurn = false;

function playComputerTurn() {
	let isHit = true;
	while (isHit && !current.gameboard.checkAllShipsSunk()) {
		isHit = opponent.attack(current.gameboard);
	}
	isPlayerTurn = true;
}

function startGame(secondPlayer) {
	opponent = secondPlayer;
	opponent.gameboard.placeShipsRandomly(fleetLengths);
	modeButtons.classList.add("hidden");
	namesForm.classList.add("hidden");
	game.classList.remove("hidden");
	renderBoards();
}

function switchPlayers() {
	const previous = current;
	current = opponent;
	opponent = previous;
}

function showCover() {
	selectedShip = null;
	renderBoards();
	coverText.textContent = `Pass the device to ${current.name}`;
	game.classList.add("hidden");
	cover.classList.remove("hidden");
}

function announceWinner(name) {
	message.textContent = name === "You" ? "You win!" : `${name} wins!`;
	isPlayerTurn = false;
}

function checkWinner() {
	if (opponent.gameboard.checkAllShipsSunk()) {
		announceWinner(current.name);
	} else if (current.gameboard.checkAllShipsSunk()) {
		announceWinner(opponent.name);
	}
}

computerButton.addEventListener("click", () => {
	startGame(new ComputerPlayer("Computer"));
});

twoPlayerButton.addEventListener("click", () => {
	modeButtons.classList.add("hidden");
	namesForm.classList.remove("hidden");
});

namesForm.addEventListener("submit", (event) => {
	event.preventDefault();
	current.name = nameOne.value;
	isTwoPlayer = true;
	startGame(new Player(nameTwo.value));
});

shuffleButton.addEventListener("click", () => {
	current.gameboard = new Gameboard();
	current.gameboard.placeShipsRandomly(fleetLengths);
	selectedShip = null;
	renderBoards();
});

readyButton.addEventListener("click", () => {
	cover.classList.add("hidden");
	game.classList.remove("hidden");
	if (hasStarted) isPlayerTurn = true;
});

// One action per press: a held Enter must not run past the cover screen.
document.addEventListener("keydown", (event) => {
	if (event.key !== "Enter" || isEnterHeld) return;
	isEnterHeld = true;
	if (!cover.classList.contains("hidden")) {
		readyButton.click();
	} else if (canEndTurn) {
		canEndTurn = false;
		message.textContent = "";
		switchPlayers();
		showCover();
	}
});

document.addEventListener("keyup", (event) => {
	if (event.key === "Enter") isEnterHeld = false;
});

startButton.addEventListener("click", () => {
	if (isTwoPlayer && !isSecondPlacement) {
		isSecondPlacement = true;
		switchPlayers();
		showCover();
		return;
	}
	isPlayerTurn = true;
	hasStarted = true;
	selectedShip = null;
	hint.textContent = "";
	shuffleButton.setAttribute("disabled", "");
	startButton.setAttribute("disabled", "");

	const isSecondStarting = Math.random() < 0.5;
	if (isTwoPlayer) {
		// The second player is still current here, so swap back unless they start.
		if (!isSecondStarting) switchPlayers();
		showCover();
		return;
	}
	if (isSecondStarting) {
		message.textContent = "Computer went first.";
		playComputerTurn();
		checkWinner();
	}
	renderBoards();
});

playerBoard.addEventListener("click", (event) => {
	const { row, col } = event.target.dataset;
	if (hasStarted || row === undefined || col === undefined) return;
	selectedShip = current.gameboard.getShipAt(Number(row), Number(col));
	renderBoards();
});

document.addEventListener("keydown", (event) => {
	if (event.key.toLowerCase() !== "r" || event.ctrlKey || event.metaKey) {
		return;
	}
	const cell = playerBoard.querySelector(".selected");
	if (cell === null) return;
	const { row, col } = cell.dataset;
	if (current.gameboard.rotateShip(Number(row), Number(col))) {
		renderBoards();
	}
});

playerBoard.addEventListener("dragstart", (event) => {
	isDraggingShip = true;
	event.dataTransfer.setData(
		"text/plain",
		JSON.stringify(event.target.dataset),
	);

	const { row, col } = event.target.dataset;
	const ship = current.gameboard.getShipAt(Number(row), Number(col));
	playerBoard.querySelectorAll(".cell").forEach((cell) => {
		const { row, col } = cell.dataset;
		if (current.gameboard.getShipAt(Number(row), Number(col)) === ship) {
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
	if (hasStarted) return;
	const { row: newRow, col: newCol } = event.target.dataset;
	const { row: oldRow, col: oldCol } = JSON.parse(
		event.dataTransfer.getData("text/plain"),
	);
	if (!newRow || !newCol || !oldRow || !oldCol) {
		return false;
	}
	if (
		current.gameboard.moveShip(
			Number(oldRow),
			Number(oldCol),
			Number(newRow),
			Number(newCol),
		)
	) {
		renderBoards();
	}
});

enemyBoard.addEventListener("click", (event) => {
	const { row, col } = event.target.dataset;
	if (!isPlayerTurn || row === undefined || col === undefined) return;
	const result = opponent.gameboard.receiveAttack(Number(row), Number(col));
	if (result === null) return;
	message.textContent = "";
	if (result === false) {
		isPlayerTurn = false;
		if (isTwoPlayer) {
			canEndTurn = true;
			message.textContent = "Miss. Press Enter to end your turn.";
		} else {
			playComputerTurn();
		}
	}
	checkWinner();
	renderBoards();
});
