let calculator = {
    add(a = 0, b = 0) {
        // old logic for each function: 
        // result = +a + +b;
        // return (result.toString() === "NaN") ? "invalid" : result;
        return this.validate(+a + +b);
    },
    subtract(a = 0, b = 0) {
        return this.validate(a - b);
    },
    multiply(a = 0, b = 1) {
        return this.validate(a * b);
    }, 
    divide(a = 0, b = 1) {
        return this.validate(a / b);
    },
    validate(result) {
        let condition = result.toString() === "NaN" || result.toString() === "Infinity";
        return (condition) ? "invalid" : result;
    }
}

export default calculator;