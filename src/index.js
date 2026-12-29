import { Player, ComputerPlayer } from "./player.js";
import {
	renderBoard,
	showNameForm,
	showGame,
	showCoverScreen,
	isCoverShown,
	showMessage,
	showNames,
	lockPlacement,
} from "./dom.js";
import {
	getSelectedShip,
	clearSelection,
	setUpPlacement,
} from "./placement.js";

let current = new Player("You");
let opponent = null;
let isTwoPlayer = false;
current.shuffleShips();

const shuffleButton = document.querySelector("#shuffle");
const startButton = document.querySelector("#start");
const playerBoard = document.querySelector("#player-board");
const enemyBoard = document.querySelector("#enemy-board");
const computerButton = document.querySelector("#vs-computer");
const twoPlayerButton = document.querySelector("#two-players");
const namesForm = document.querySelector("#names");
const nameOne = document.querySelector("#name-one");
const nameTwo = document.querySelector("#name-two");
const readyButton = document.querySelector("#ready");

let hasStarted = false;
let isSecondPlacement = false;
let canEndTurn = false;
let isEnterHeld = false;

function renderBoards() {
	if (isTwoPlayer) {
		showNames(current.name, opponent.name);
	}
	renderBoard(
		playerBoard,
		current.gameboard,
		true,
		getSelectedShip(),
		!hasStarted,
	);
	renderBoard(enemyBoard, opponent.gameboard, false);
}

let isPlayerTurn = false;

function playComputerTurn() {
	opponent.takeTurn(current.gameboard);
	isPlayerTurn = true;
}

function startGame(secondPlayer) {
	opponent = secondPlayer;
	opponent.shuffleShips();
	showGame();
	renderBoards();
}

function switchPlayers() {
	const previous = current;
	current = opponent;
	opponent = previous;
}

function showCover() {
	clearSelection();
	renderBoards();
	showCoverScreen(current.name);
}

function announceWinner(name) {
	showMessage(name === "You" ? "You win!" : `${name} wins!`);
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
	showNameForm();
});

namesForm.addEventListener("submit", (event) => {
	event.preventDefault();
	current.name = nameOne.value;
	isTwoPlayer = true;
	startGame(new Player(nameTwo.value));
});

shuffleButton.addEventListener("click", () => {
	current.shuffleShips();
	clearSelection();
	renderBoards();
});

readyButton.addEventListener("click", () => {
	showGame();
	if (hasStarted) isPlayerTurn = true;
});

document.addEventListener("keydown", (event) => {
	if (event.key !== "Enter" || isEnterHeld) return;
	isEnterHeld = true;
	if (isCoverShown()) {
		readyButton.click();
	} else if (canEndTurn) {
		canEndTurn = false;
		showMessage("");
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
	clearSelection();
	lockPlacement();

	const isSecondStarting = Math.random() < 0.5;
	if (isTwoPlayer) {
		if (!isSecondStarting) switchPlayers();
		showCover();
		return;
	}
	if (isSecondStarting) {
		showMessage("Computer went first.");
		playComputerTurn();
		checkWinner();
	}
	renderBoards();
});

enemyBoard.addEventListener("click", (event) => {
	const { row, col } = event.target.dataset;
	if (!isPlayerTurn || row === undefined || col === undefined) return;
	const result = opponent.gameboard.receiveAttack(Number(row), Number(col));
	if (result === null) return;
	showMessage("");
	if (result === false) {
		isPlayerTurn = false;
		if (isTwoPlayer) {
			canEndTurn = true;
			showMessage("Miss. Press Enter to end your turn.");
		} else {
			playComputerTurn();
		}
	}
	checkWinner();
	renderBoards();
});

setUpPlacement(
	playerBoard,
	() => current.gameboard,
	() => hasStarted,
	renderBoards,
);
