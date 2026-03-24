function analyzeArray(input = [], ...args) {
    let arr = Array.isArray(input) ? [...input, ...args] : [input, ...args];
    if (arr.length === 0) return "empty";
    let obj = arr.reduce((obj, item) => {
        item = +item;
        obj.sum = obj.sum + item;
        obj.max = obj.max > item ? obj.max : item;
        obj.min = obj.min < item ? obj.min : item;
        return obj;
    }, {
        sum: 0,
        max: +arr[0],
        min: +arr[0]
    });
    if (obj.sum.toString() === "NaN") return "invalid";
    return {
        average: (obj.sum / arr.length),
        min: obj.min,
        max: obj.max,
        length: arr.length
    }
}

export default analyzeArray;