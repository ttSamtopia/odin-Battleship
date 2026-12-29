import Ship from "./ship.js";

//hit Tests
test("Hit method adds one hit", () => {
	const testShip = new Ship(4);
	testShip.hit();
	expect(testShip.hits).toBe(1);
});

//isSunk Tests
test("A new ship is not sunk", () => {
	const testShip = new Ship(4);
	expect(testShip.isSunk()).toBe(false);
});

test("A ship is sunk after as many hits as its length", () => {
	const testShip = new Ship(4);
	for (let i = 0; i < 4; i++) {
		testShip.hit();
	}
	expect(testShip.isSunk()).toBe(true);
});

test("A ship one hit short is not sunk", () => {
	const testShip = new Ship(4);
	for (let i = 0; i < 3; i++) {
		testShip.hit();
	}
	expect(testShip.isSunk()).toBe(false);
});

test("A ship of length 1 is sunk after one hit", () => {
	const testShip = new Ship(1);
	testShip.hit();
	expect(testShip.isSunk()).toBe(true);
});

test("A sunk ship stays sunk after extra hits", () => {
	const testShip = new Ship(1);
	testShip.hit();
	testShip.hit();
	expect(testShip.isSunk()).toBe(true);
});
