import Api from '@/Api.js'

export function getBeerwithme(beerWithMeId) {
  const meta = Api.get(`/beerwithme/${beerWithMeId}`)
  console.log(meta)
  return Api.get(`/beerwithme/${beerWithMeId}`)
}

export function addBeerWithMe(data) {
  return Api.post('/beerwithme', data)
}

export function editBeerWithMe(beerWithMeId, data) {
  return Api.patch(`/beerwithme/${beerWithMeId}`, data)
}

export function deleteBeerWithMe(beerWithMeId) {
  return Api.delete(`/beerwithme/${beerWithMeId}`)
}
export function getBeerWithMes(params) {
  return Api.get('/beerwithme', { params })
}
