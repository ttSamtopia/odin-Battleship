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

function renderBoards() {
	renderBoard(playerBoard, player.gameboard, true);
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
	renderBoards();
});

startButton.addEventListener("click", () => {
	isPlayerTurn = true;
	shuffleButton.setAttribute("disabled", "");
	startButton.setAttribute("disabled", "");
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
