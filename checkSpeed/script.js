const sentence = checkSpeed(130);
console.log(sentence);

function checkSpeed(speed) {
  const speedLimit = 70;
  const pointPerKm = 5;

  if (typeof speed !== 'number') return NaN;

  if (speed < speedLimit + pointPerKm) return 'Ok';

  const points = Math.floor((speed - speedLimit) / pointPerKm);

  if (points === 1) return `Point: ${points}`;

  if (points >= 12)
    return `Points: 12. DRIVER LICENSE SUSPENDED. Your Points: ${points}`;

  return `Points: ${points}`;
}
