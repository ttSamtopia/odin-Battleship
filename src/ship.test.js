import Ship from "./ship.js";

const testShip = new Ship(4);

test("Hit method adds one hit", () => {
	testShip.hit();
	expect(testShip.hits).toBe(1);
});
