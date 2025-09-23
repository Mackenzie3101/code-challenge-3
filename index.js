// Sample JSON URL or embedded data
const moviesUrl = 'db.json'; // adjust to your JSON file path if different

// DOM Elements
const filmsList = document.getElementById('films');
const poster = document.getElementById('poster');
const title = document.getElementById('title');
const showtime = document.getElementById('showtime');
const runtime = document.getElementById('runtime');
const description = document.getElementById('description');
const availableTickets = document.getElementById('available-tickets');
const buyButton = document.getElementById('buy-ticket');

// Keep reference to current movie
let currentMovie = null;

// Fetch movies and render them
fetch(moviesUrl)
  .then(res => res.json())
  .then(data => {
    const movies = data.films;

    // Display first movie by default
    if (movies.length > 0) {
      displayMovie(movies[0]);
    }

    // Populate movie list
    movies.forEach(movie => {
      const li = document.createElement('li');
      li.textContent = movie.title;
      li.addEventListener('click', () => displayMovie(movie));
      filmsList.appendChild(li);
    });
  })
  .catch(err => {
    console.error('Failed to load movies:', err);
  });

// Display movie details
function displayMovie(movie) {
  currentMovie = { ...movie }; // clone to avoid mutating original
  poster.src = movie.poster;
  title.textContent = movie.title;
  showtime.textContent = movie.showtime;
  runtime.textContent = movie.runtime;
  description.textContent = movie.description;

  const ticketsAvailable = movie.capacity - movie.tickets_sold;
  availableTickets.textContent = ticketsAvailable;

  updateBuyButton(ticketsAvailable);
}

// Handle ticket buying
buyButton.addEventListener('click', () => {
  if (!currentMovie) return;

  const ticketsAvailable = currentMovie.capacity - currentMovie.tickets_sold;

  if (ticketsAvailable > 0) {
    currentMovie.tickets_sold += 1;
    availableTickets.textContent = currentMovie.capacity - currentMovie.tickets_sold;

    // Disable if sold out
    updateBuyButton(currentMovie.capacity - currentMovie.tickets_sold);
  }
});

function updateBuyButton(ticketsLeft) {
  buyButton.disabled = ticketsLeft <= 0;
  buyButton.textContent = ticketsLeft > 0 ? 'Buy Ticket' : 'Sold Out';
}
