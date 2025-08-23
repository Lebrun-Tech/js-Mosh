shoStars(20);

function shoStars(rows) {
  // Number of rows
  for (let i = 1; i <= rows; i++) {
    let stars = '';
    // Add Stars
    for (let j = 0; j < i; j++) {
      stars += '*';
    }
    console.log(stars);
  }
}
