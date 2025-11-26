import Api from '../Api'

export const getAllBars = () => Api.get('/bars')
  .then(res => res.data)
  .catch(err => console.log(err, 'Failed to fetch any bars'))

export const getBarById = (id) => Api.get(`/bars/${id}`)
  .then(res => res.data)
  .catch(err => console.log(err, `Failed to fetch bar with id: ${id}`))

// not sure if this should be in the client
export const deleteAllBars = () => Api.delete('/bars')
  .then(res => res.data)
  .catch(err => console.log(err, 'Failed to delete any bars'))

// not sure hwo to delete by ID...
export const deleteBarById = (id) => Api.delete(`/bars/${id}`)
  .then(res => res.data)
  .catch(err => console.log(err, `Failed to delete bar with id: ${id}`))

export const postBar = (body) => Api.post('/bars', body)
  .then(res => res.data)
  .catch(err => console.log(err, 'Failed to post bar'))

export const putBar = (id, body) => Api.put(`/bars/${id}`, body)
  .then(res => res.data)
  .catch(err => console.log(err, 'Failed to put bar'))
