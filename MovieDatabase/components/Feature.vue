<template>
    <div class="feature-section">
      <h2>Featured Movies</h2>
      <div v-if="movies.length" class="movie-list">
        <div v-for="movie in movies" :key="movie.id" class="movie-item">
          <img :src="getImageUrl(movie.poster_path)" :alt="movie.title" />
          <h3>{{ movie.title }}</h3>
        </div>
      </div>
      <p v-else>Loading...</p>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        movies: [],
      };
    },
    methods: {
      async fetchMovies() {
        try {
          const apiKey = process.env.VUE_APP_TMDB_API_KEY;
          const response = await axios.get(
            `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=en-US&page=1`
          );
  
          // Get the list of movies and pick 3 random ones
          const allMovies = response.data.results;
          this.movies = this.getRandomMovies(allMovies, 3);
        } catch (error) {
          console.error('Error fetching movies:', error);
        }
      },
      getRandomMovies(moviesArray, count) {
        const shuffled = moviesArray.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
      },
      getImageUrl(path) {
        return `https://image.tmdb.org/t/p/w500${path}`;
      },
    },
    mounted() {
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
    width: 150px;
    text-align: center;
  }
  </style>
  