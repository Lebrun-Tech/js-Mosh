showPrimes(5);

function showPrimes(limit) {
  // loop from 2 to the limit
  for (let number = 2; number <= limit; number++) {
    let isPrime = true;
    // Check if number is prime
    for (let divisor = 2; divisor < number; divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) console.log(number);
  }
}
