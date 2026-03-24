import caesarCipher from "./caesarCipher";

test('basic usage: "abc" to be "def"', () => {
    expect(caesarCipher("abc", 3)).toBe("def");
});

test('wrapping around: "xyz" to be "abc"', () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test('negative shift: "abc" with -1 to be "zab"', () => {
    expect(caesarCipher("abc", -1)).toBe("zab");
});

test('big keys = small keys (3 === 8999)', () => {
    let smallKey = caesarCipher("zain", 3);
    let bigKey = caesarCipher("zain", 8999);
    expect(bigKey).toBe(smallKey);
});

test('negative: big keys = small keys (3 === 8999)', () => {
    let smallKey = caesarCipher("zain", -3);
    let bigKey = caesarCipher("zain", -8999);
    expect(bigKey).toBe(smallKey);
});

test('case sensitivity: "HeLLo" to be "KhOOr"', () => {
    expect(caesarCipher('HeLLo', 3)).toBe("KhOOr");
});

test('other characters: "Hello, World!" to be "Khoor, Zruog!"', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe("Khoor, Zruog!");
});

test('missing parameter: "abc" to be "abc"', () => {
    expect(caesarCipher("abc")).toBe("abc");
});

test('no parameter: empty string', () => {
    expect(caesarCipher()).toBe("");
});

test('invalid input: invalid input', () => {
    expect(caesarCipher(123)).toBe("invalid input");
});
