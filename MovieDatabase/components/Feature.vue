<template>
  <div class="feature-section">
    <h2>Featured Movies</h2>
    <div v-if="isLoading" class="loading">
      <p>Loading...</p>
    </div>
    <div v-else-if="movies.length > 0" class="movie-list">
      <div v-for="movie in movies" :key="movie.id" class="movie-item">
        <img :src="getImageUrl(movie.poster_path)" :alt="movie.title" />
        <h3>{{ movie.title }}</h3>
      </div>
    </div>
    <p v-else>No movies available</p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      movies: [],
      isLoading: true, // To manage loading state
    };
  },
  methods: {
    async fetchMovies() {
      console.log('fetchMovies called'); // Log that fetchMovies is being called
      try {
        const apiKey=process.env.VUE_APP_TMDB_API_KEY
        console.log('API Key:', apiKey); // Check if API key is loaded correctly

        // If no API key, log and return early
        if (!apiKey) {
          console.error('API key is missing. Ensure it is defined in your .env file.');
          this.isLoading = false;
          return;
        }

        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=en-US&page=1`
        );

        console.log('API Response:', response); // Log the full response for debugging

        const allMovies = response.data.results;

        // Check if the response contains movies and log the result
        if (allMovies && allMovies.length > 0) {
          console.log('Movies found:', allMovies); // Log the found movies
          this.movies = this.getRandomMovies(allMovies, 3);
        } else {
          console.error('No movies found in the response.');
          this.movies = []; // Reset movies if empty or error in API response
        }
      } catch (error) {
        console.error('Error fetching movies:', error);
        this.movies = []; // Reset movies on error
      } finally {
        console.log('Fetching complete'); // Log when fetch completes
        this.isLoading = false; // Ensure loading state is false after fetch
      }
    },
    getRandomMovies(moviesArray, count) {
      const shuffled = moviesArray.sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    },
    getImageUrl(path) {
      // Provide a default image if poster_path is missing
      return path ? `https://image.tmdb.org/t/p/w500${path}` : 'path/to/default-image.jpg';
    },
  },
  mounted() {
    console.log('Component mounted'); // Log when component is mounted
    this.fetchMovies();
  },
};
</script>

<style scoped>
.feature-section {
  text-align: center;
}
.movie-list {
  display: flex;
  gap: 1rem;
  justify-content: center;
}
.movie-item {
  width: 200px;
}
.movie-item img {
  width: 100%;
  height: auto;
  border-radius: 8px;
}
.loading {
  font-size: 18px;
  color: #333;
}
</style>