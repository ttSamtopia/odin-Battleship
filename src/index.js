import { Player, ComputerPlayer } from "./player.js";
import renderBoard from "./dom.js";

const playerFleet = [
	{ length: 5, row: 0, col: 0, direction: "horizontal" },
	{ length: 4, row: 2, col: 3, direction: "vertical" },
	{ length: 3, row: 4, col: 6, direction: "horizontal" },
	{ length: 3, row: 6, col: 0, direction: "vertical" },
	{ length: 2, row: 9, col: 5, direction: "horizontal" },
];

const enemyFleet = [
	{ length: 5, row: 1, col: 8, direction: "vertical" },
	{ length: 4, row: 0, col: 1, direction: "horizontal" },
	{ length: 3, row: 7, col: 4, direction: "horizontal" },
	{ length: 3, row: 3, col: 1, direction: "vertical" },
	{ length: 2, row: 9, col: 8, direction: "horizontal" },
];

function placeFleet(player, fleet) {
	fleet.forEach(({ length, row, col, direction }) => {
		player.gameboard.placeShip(length, row, col, direction);
	});
}

const player = new Player();
const enemy = new ComputerPlayer();
placeFleet(player, playerFleet);
placeFleet(enemy, enemyFleet);

const playerBoard = document.querySelector("#player-board");
const enemyBoard = document.querySelector("#enemy-board");
const message = document.querySelector("#message");

function renderBoards() {
	renderBoard(playerBoard, player.gameboard, true);
	renderBoard(enemyBoard, enemy.gameboard, false);
}

let isPlayerTurn = true;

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
