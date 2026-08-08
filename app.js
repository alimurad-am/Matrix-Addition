let matrix1 = [
    [1, 3, 4, 6],
    [5, 6, 9, 2],
    [6, 2, 7, 3]
]
let matrix2 = [
    [5, 6, 7, 2],
    [6, 7, 2, 0],
    [9, 6, 0, 2]
]
let result = [];
for (let i = 0; i < matrix1.length; i++){
    for(let j = 0; j < matrix1[i].length; j++){
        let sum = matrix1[i][j] + matrix2[i][j]
        if(result[i] === undefined){
            result[i] = [];
        }
        result[i].push(sum);
    }
}
console.log(result);