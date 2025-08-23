const movie = {
  title: 'Gladiator',
  releaseYear: 1997,
  rating: 4.9,
  director: 'Lebrun',
  country: 'Haiti',
};

showProperties(movie);

function showProperties(obj) {
  for (let value in movie)
    if (typeof movie[value] === 'string') console.log(value, movie[value]);
}
