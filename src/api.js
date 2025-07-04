const API_KEY = '08a01284b86aefb43ff44fd8655d0fc6' // replace with your key
const BASE_URL = 'https://api.themoviedb.org/3'

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

export const getPopularMovies = (page = 1) =>
  `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`

export const getTopRatedMovies = (page = 1) =>
  `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${page}`

export const getUpcomingMovies = (page = 1) =>
  `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&page=${page}`

export const getMovieDetails = movieId =>
  `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`

export const getMovieCast = movieId =>
  `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`

export const getSearchedMovies = (query, page = 1) =>
  `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`
