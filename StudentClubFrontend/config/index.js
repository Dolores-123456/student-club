const isDev = process.env.NODE_ENV === 'development'

export default {
  BASE_URL: isDev ? 'http://localhost:8080' : '',
  API_PREFIX: '/api',
  TIMEOUT: 30000
}