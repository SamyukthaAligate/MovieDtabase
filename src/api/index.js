const API_KEY = '08a01284b86aefb43ff44fd8655d0fc6'

const API_BASE_URL = 'https://api.themoviedb.org/3'

export const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500'
export const IMG_PLACEHOLDER =
  'https://via.placeholder.com/500x750?text=No+Image'

export const fetchFromAPI = async (endpoint, params = {}) => {
  const url = new URL(`${API_BASE_URL}${endpoint}`)

  url.searchParams.append('api_key', API_KEY)
  url.searchParams.append('language', 'en-US')

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value)
  })

  const response = await fetch(url)
  const data = await response.json()

  return data
}
