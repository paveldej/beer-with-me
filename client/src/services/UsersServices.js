import Api from '@/Api.js'

export function getUser(userId) {
  const meta = Api.get(`/users/${userId}`)
  console.log(meta)
  return Api.get(`/users/${userId}`)
}
export function getUsers(params) {
  console.log(params)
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
