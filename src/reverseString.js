function reverse(str='') {
    if (typeof str !== "string") return "invalid";
    return str.split('').reverse().join('');
}

export default reverse;