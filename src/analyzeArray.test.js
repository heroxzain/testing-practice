import analyzeArray from "./analyzeArray";

test("basic usage", () => {
    let object = {
        average: 4,
        min: 1,
        max: 8,
        length: 6
    }
    expect(analyzeArray([1,8,3,4,2,6])).toEqual(object);
});

test("two parameters", () => {
    let object = {
        average: 4.5,
        min: 1,
        max: 8,
        length: 2
    }
    expect(analyzeArray([1,8])).toEqual(object);
});

test("single parameter", () => {
    let object = {
        average: 1,
        min: 1,
        max: 1,
        length: 1
    }
    expect(analyzeArray([1])).toEqual(object);
});

test("string parameters", () => {
    let object = {
        average: 4.5,
        min: 1,
        max: 8,
        length: 2
    }
    expect(analyzeArray(["1", "8"])).toEqual(object);
});

test("all negative parameters", () => {
    let object = {
        average: -4,
        min: -8,
        max: -1,
        length: 6
    }
    expect(analyzeArray([-1,-8,-3,-4,-2,-6])).toEqual(object);
});

test("multiple parameters", () => {
    let object = {
        average: 4,
        min: 1,
        max: 8,
        length: 6
    }
    expect(analyzeArray(1,8,3,4,2,6)).toEqual(object);
});

test("no parameters", () => {
    expect(analyzeArray()).toBe("empty");
});

test("single parameter number", () => {
    let object = {
        average: 1,
        min: 1,
        max: 1,
        length: 1
    }
    expect(analyzeArray(1)).toEqual(object);
});

test("invalid parameters", () => {
    expect(analyzeArray("abc", 18)).toBe("invalid");
});

test("invalid parameter", () => {
    expect(analyzeArray({key: "value"})).toBe("invalid");
});
