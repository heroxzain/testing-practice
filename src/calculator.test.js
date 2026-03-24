import calculator from "./calculator";

describe("Addition", () => {
    test("basic addition (2+2)", () => {
        expect(calculator.add(2, 2)).toBe(4);
    });

    test("float addition (2.1 + 2.3)", () => {
        expect(calculator.add(2.1, 2.3)).toBe(4.4);
    });

    test("float addition (2.1 + 2.3)", () => {
        expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    test('string addition ("2" + "2")', () => {
        expect(calculator.add("2", "2")).toBe(4);
    });

    test('handle invalid input', () => {
        expect(calculator.add(12, "abc")).toBe("invalid");
    });

    test('missing single parameter', () => {
        expect(calculator.add(4)).toBe(4);
    });

    test('missing both parameters', () => {
        expect(calculator.add()).toBe(0);
    });

    test('handle boolean', () => {
        expect(calculator.add(true, false)).toBe(1);
    });
});

describe("Subtraction", () => {
    test("basic subtraction (2-2)", () => {
        expect(calculator.subtract(2, 2)).toBe(0);
    });

    test("float subtaction (2.3 - 2.1)", () => {
        expect(calculator.subtract(2.3, 2.1)).toBeCloseTo(0.2);
    });

    test("negative float subtaction (2.1 - 2.3)", () => {
        expect(calculator.subtract(2.1, 2.3)).toBeCloseTo(-0.2);
    });

    test('string subtraction ("2" - "2")', () => {
        expect(calculator.subtract("2", "2")).toBe(0);
    });

    test('mix subtraction ("2" - 1)', () => {
        expect(calculator.subtract("2", 1)).toBe(1);
    });

    test('handle invalid input', () => {
        expect(calculator.subtract(12, "abc")).toBe("invalid");
    });

    test('missing single parameter', () => {
        expect(calculator.subtract(4)).toBe(4);
    });

    test('missing both parameters', () => {
        expect(calculator.subtract()).toBe(0);
    });

    test('handle boolean', () => {
        expect(calculator.subtract(true, false)).toBe(1);
    });

    test('handle large numbers', () => {
        expect(calculator.subtract(4, 99999)).toBe(-99995);
    });
});

describe("Multiplication", () => {
    test("basic multiplication (2 * 2)", () => {
        expect(calculator.multiply(2, 2)).toBe(4);
    });

    test("single negative multiplication (2 * -2)", () => {
        expect(calculator.multiply(2, -2)).toBe(-4);
    });

    test("double negative multiplication (-2 * -2)", () => {
        expect(calculator.multiply(-2, -2)).toBe(4);
    });

    test('string multiplication ("2" * "2")', () => {
        expect(calculator.multiply("2", "2")).toBe(4);
    });

    test('string negative multiplication ("2" * "-2")', () => {
        expect(calculator.multiply("2", "-2")).toBe(-4);
    });

    test("float multiplication (2.3 * 2.1)", () => {
        expect(calculator.multiply(2.3, 2.1)).toBeCloseTo(4.83);
    });

    test("cumulative property", () => {
        let a = calculator.multiply(2, 4);
        let b = calculator.multiply(4, 2);
        expect(a).toEqual(b);
    });

    test('handle invalid input', () => {
        expect(calculator.multiply(12, "abc")).toBe("invalid");
    });

    test('missing single parameter', () => {
        expect(calculator.multiply(4)).toBe(4);
    });

    test('missing both parameters', () => {
        expect(calculator.multiply()).toBe(0);
    });

    test('handle boolean', () => {
        expect(calculator.multiply(true, false)).toBe(0);
    });
});

describe("Division", () => {
    test("basic division (2 / 2)", () => {
        expect(calculator.divide(2, 2)).toBe(1);
    });

    test("basic division nominator (4 / 2)", () => {
        expect(calculator.divide(4, 2)).toBe(2);
    });

    test("basic division denominator (2 / 4)", () => {
        expect(calculator.divide(2, 4)).toBe(1 / 2);
    });

    test("divide by zero (2 / 0)", () => {
        expect(calculator.divide(2, 0)).toBe("invalid");
    });

    test("divide by infinity (2 / infinity)", () => {
        expect(calculator.divide(2, Infinity)).toBe(0);
    });

    test("zero by divide (0 / 2)", () => {
        expect(calculator.divide(0, 2)).toBe(0);
    });

    test('handle invalid input', () => {
        expect(calculator.divide(12, "abc")).toBe("invalid");
    });

    test('missing single parameter', () => {
        expect(calculator.divide(4)).toBe(4);
    });

    test('missing both parameters', () => {
        expect(calculator.divide()).toBe(0);
    });

    test('string negative division ("4" / "-2")', () => {
        expect(calculator.divide("4", "-2")).toBe(-2);
    });
});
