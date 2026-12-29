import { Player, ComputerPlayer } from "./player.js";
import renderBoard from "./dom.js";
import Gameboard from "./gameboard.js";

const fleetLengths = [5, 4, 3, 3, 2];

const player = new Player();
const enemy = new ComputerPlayer();
player.gameboard.placeShipsRandomly(fleetLengths);
enemy.gameboard.placeShipsRandomly(fleetLengths);

const shuffleButton = document.querySelector("#shuffle");
const startButton = document.querySelector("#start");
const playerBoard = document.querySelector("#player-board");
const enemyBoard = document.querySelector("#enemy-board");
const message = document.querySelector("#message");
const hint = document.querySelector("#hint");

let selectedShip = null;
let hasStarted = false;

function renderBoards() {
	renderBoard(playerBoard, player.gameboard, true, selectedShip);
	renderBoard(enemyBoard, enemy.gameboard, false);
}

let isPlayerTurn = false;

function playComputerTurn() {
	let isHit = true;
	while (isHit && !player.gameboard.checkAllShipsSunk()) {
		isHit = enemy.attack(player.gameboard);
	}
	isPlayerTurn = true;
}

function announceWinner(name) {
	message.textContent = name === "You" ? "You win!" : `${name} wins!`;
	isPlayerTurn = false;
}

function checkWinner() {
	if (enemy.gameboard.checkAllShipsSunk()) {
		announceWinner("You");
	} else if (player.gameboard.checkAllShipsSunk()) {
		announceWinner("Computer");
	}
}

shuffleButton.addEventListener("click", () => {
	player.gameboard = new Gameboard();
	player.gameboard.placeShipsRandomly(fleetLengths);
	selectedShip = null;
	renderBoards();
});

startButton.addEventListener("click", () => {
	isPlayerTurn = true;
	hasStarted = true;
	selectedShip = null;
	hint.textContent = "";
	shuffleButton.setAttribute("disabled", "");
	startButton.setAttribute("disabled", "");
	renderBoards();
});

playerBoard.addEventListener("click", (event) => {
	const { row, col } = event.target.dataset;
	if (hasStarted || row === undefined || col === undefined) return;
	selectedShip = player.gameboard.getShipAt(Number(row), Number(col));
	renderBoards();
});

document.addEventListener("keydown", (event) => {
	if (event.key.toLowerCase() !== "r" || event.ctrlKey || event.metaKey) {
		return;
	}
	const cell = playerBoard.querySelector(".selected");
	if (cell === null) return;
	const { row, col } = cell.dataset;
	if (player.gameboard.rotateShip(Number(row), Number(col))) {
		renderBoards();
	}
});

playerBoard.addEventListener("dragstart", (event) => {
	event.dataTransfer.setData(
		"text/plain",
		JSON.stringify(event.target.dataset),
	);
});

playerBoard.addEventListener("dragover", (event) => {
	event.preventDefault();
});

playerBoard.addEventListener("drop", (event) => {
	if (hasStarted) return;
	const { row: newRow, col: newCol } = event.target.dataset;
	const { row: oldRow, col: oldCol } = JSON.parse(
		event.dataTransfer.getData("text/plain"),
	);
	if (!newRow || !newCol || !oldRow || !oldCol) {
		return false;
	}
	if (
		player.gameboard.moveShip(
			Number(oldRow),
			Number(oldCol),
			Number(newRow),
			Number(newCol),
		)
	) {
		renderBoard(playerBoard, player.gameboard, true, null);
	}
});

enemyBoard.addEventListener("click", (event) => {
	const { row, col } = event.target.dataset;
	if (!isPlayerTurn || row === undefined || col === undefined) return;
	const result = enemy.gameboard.receiveAttack(Number(row), Number(col));
	if (result === null) return;
	if (result === false) {
		isPlayerTurn = false;
		playComputerTurn();
	}
	checkWinner();
	renderBoards();
});

renderBoards();
