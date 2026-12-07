//count - solution  

let input = ["h", "e", "l", "l", "o"]

let ans = {}

for (let i = 0; i < input.length; i++){
    let letters = input[i];

    if (ans[letters] === undefined ) {
        ans[letters] = 1
    } else {
        ans[letters]++
    }
}

console.log(ans)