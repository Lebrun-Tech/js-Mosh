const array = [undefined, 0, 3, 11, '', null, 7, NaN, 9, false, 0n, , 81];
console.log(countTruthy(array));

function countTruthy(array) {
  let count = 0;
  for (let item of array) {
    if (item) count++;
  }
  return count;
}
