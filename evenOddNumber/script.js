showNumbers(15);

function showNumbers(limit) {
  if (typeof limit !== 'number') console.log(NaN);

  for (let number = 0; number <= limit; number++) {
    if (number % 2 === 0) console.log(`${number} "EVEN"`);
    else console.log(`${number} "ODD"`);
  }
}
