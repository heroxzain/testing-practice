function capitalize(str = '') {
    if (typeof str !== "string") 
        return "no valid characters"; 
    return str.split('').map((char, i) => 
        (i === 0) ? char.toUpperCase() : char
    ).join('');
}

export default capitalize;