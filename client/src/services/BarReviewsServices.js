// src/services/BarReviewServices.js
import Api from '../Api.js' // named import of Axios instance

// GET /bars/:bar_id/reviews
export function getBarReviews(barId) {
  return Api.get(`/bars/${barId}/reviews`)
    .then(res => res.data)
    .catch(err => {
      console.error('GET error:', err)
      throw err
    })
}

// POST /bars/:bar_id/reviews
export function createBarReview(barId, data) {
  return Api.post(`/bars/${barId}/reviews`, data)
    .then(res => res.data)
    .catch(err => {
      console.error('POST error:', err)
      throw err
    })
}
