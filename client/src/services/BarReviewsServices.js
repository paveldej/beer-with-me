// src/services/BarReviewsService.js
import Api from '@/Api.js'

export function getBarReviews(barID) {
  const meta = Api.get(`/bars/${barID}/reviews`)
  console.log(meta)
  return Api.get(`/bars/${barID}/reviews`)
}

export function addBarReview(barID, data) {
  return Api.post(`/bars/${barID}/reviews`, data)
}

// wrapper that constructs the data, making it cleaner on the frontend
export function addBarReviewSimple(barID, text, rating) {
  return Api.post(`/bars/${barID}/reviews`, { text, rating })
}

export function getReviews(params) {
  return Api.get('/reviews', { params })
}

export function deleteReview(id) {
  return Api.delete(`/reviews/${id}`)
}

export function updateReview(id, data) {
  return Api.patch(`/reviews/${id}`, data)
}
