import capitalize from "./capitalize";

test("one word", () => {
    expect(capitalize("zain")).toBe("Zain");
});

test("two words", () => {
    expect(capitalize("web developer")).toBe("Web developer");
});

test("empty string", () => {
    expect(capitalize("")).toBe("");
});

test("already capitalized", () => {
    expect(capitalize("Zain")).toBe("Zain");
});
