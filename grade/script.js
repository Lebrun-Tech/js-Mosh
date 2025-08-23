const marks = [90, 100, 50, 80];
console.log(calculateGrade(marks));
// calculateGrade(marks);

function calculateGrade(marks) {
  let sum = 0;
  for (let value of marks) sum += value;
  const average = Math.floor(sum / marks.length);
  console.log(average);

  if (average < 60) return 'F';
  if (average < 70) return 'D';
  if (average < 80) return 'C';
  if (average < 90) return 'B';
  return 'A';
}
