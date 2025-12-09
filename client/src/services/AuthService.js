import Api from '../Api.js'

const register = (credentials) => {
  return Api.post('/auth/register', credentials)
}

const login = (credentials) => {
  return Api.post('/auth/createSession', credentials)
}

const logout = () => {
  return Api.post('/auth/endSession')
}

const getMe = () => {
  return Api.get('/auth/me')
}

export default { register, login, logout, getMe }
