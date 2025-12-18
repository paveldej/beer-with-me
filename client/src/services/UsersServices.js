import Api from '@/Api.js'

export function getUser(userId) {
  return Api.get(`/users/${userId}`)
}
export function getUsers(params) {
  return Api.get('/users', { params })
}

export function addUser(data) {
  return Api.post('/users', data)
}

export function patchUser(userId, data) {
  return Api.patch(`/users/${userId}`, data)
}
export function putUser(userId, data) {
  return Api.patch(`/users/${userId}`, data)
}
export function deleteUser(userId) {
  return Api.delete(`/users/${userId}`)
}
