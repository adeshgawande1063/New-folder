// function sum(a,b){
//     return a+b;
// }
// const ans = sum(1,2)
// console.log(ans);
 
const arr = [1, 2, 3, 4, 5, 6, 7];

function filterlogic (n){
    if (n % 2 == 0) {
        return true;
    }else {
        return false;
    }
}

const ans = arr.filter(filterlogic);
console.log(ans);
// const ans = input.map(function(i) {
//     return i = 2+2;
// })

// // const ans = input.map(transform);
// console.log(ans)