import Api from '../Api.js'

const register = (credentials) => {
  return Api.post('/auth/register', credentials)
}

const login = (credentials) => {
  return Api.post('/auth/login', credentials)
}

const logout = () => {
  return Api.post('/auth/logout')
}

const getMe = () => {
  return Api.get('/auth/me')
}

export default { register, login, logout, getMe }
