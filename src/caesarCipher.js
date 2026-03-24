function encrypt(char, shift, alphabets) {
    let key = (alphabets.indexOf(char) + shift) % alphabets.length;
    return alphabets.at(key); // previously: return alphabets[key];
}

function caesarCipher(str = "", shift = 0) {
    if (typeof str !== "string") return "invalid input";

    let lowerCase = "abcdefghijklmnopqrstuvwxyz";
    let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    return str.split('').map(char => {
        if (lowerCase.includes(char))
            return encrypt(char, shift, lowerCase);
        else if (upperCase.includes(char))
            return encrypt(char, shift, upperCase);
        else 
            return char;
    }).join('');
}

export default caesarCipher;