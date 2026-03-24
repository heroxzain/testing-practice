import reverse from "./reverseString";

test('"abc" should be "cba', () => {
    expect(reverse("abc")).toBe("cba");
})

test('"xyz" should be "zyx', () => {
    expect(reverse("xyz")).toBe("zyx");
})

test('"123" should be "invalid"', () => {
    expect(reverse(123)).toBe("invalid");
})

test('string "123" should be "321"', () => {
    expect(reverse("123")).toBe("321");
})

test('"z a i n " should be " n i a z', () => {
    expect(reverse("z a i n ")).toBe(" n i a z");
})

