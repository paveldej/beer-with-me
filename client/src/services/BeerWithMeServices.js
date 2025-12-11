import Api from '@/Api.js'
import { useBeerWithMeStore } from '@/stores/BeerWithMeStore.js'

export function getBeerwithme(beerWithMeId) {
  const meta = Api.get(`/beerwithme/${beerWithMeId}`)
  console.log(meta)
  return Api.get(`/beerwithme/${beerWithMeId}`)
}

export async function addBeerWithMe(data) {
  const res = await Api.post('/beerwithme', data)
  const store = useBeerWithMeStore()
  store.refreshPosts = true
  return res
}

export async function editBeerWithMe(beerWithMeId, data) {
  const res = await Api.patch(`/beerwithme/${beerWithMeId}`, data)
  const store = useBeerWithMeStore()
  store.refreshPosts = true
  return res
}

export async function deleteBeerWithMe(beerWithMeId) {
  const res = await Api.delete(`/beerwithme/${beerWithMeId}`)
  const store = useBeerWithMeStore()
  store.refreshPosts = true
  return res
}
export function getBeerWithMes(params) {
  return Api.get('/beerwithme', { params })
}
