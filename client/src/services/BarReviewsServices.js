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
