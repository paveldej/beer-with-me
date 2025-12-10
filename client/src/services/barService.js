import Api from '../Api'

export const getAllBars = () => Api.get('/bars')
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, 'Failed to fetch any bars')
    throw err
  })

export const getBarsWithName = (name) =>
  Api.get('/bars', { params: { name } })
    .then((res) => {
      return res.data
    })
    .catch((err) => {
      console.log(err, `failed to fetch bar with name: ${name}`)
      throw err
    })

export const getBarsWithAttribute = (name, lng, lat, distance, page, limit) =>
  Api.get('/bars', { params: { name, lng, lat, distance, page, limit } })
    .then((res) => {
      return res.data
    })
    .catch((err) => {
      console.log(err, `failed to fetch bar with name: ${name}`)
      throw err
    })

export const getBarById = (id) => Api.get(`/bars/${id}`)
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, `failed to fetch bar with id: ${id}`)
    throw err
  })

// not sure if this should be in the client
export const deleteAllBars = () => Api.delete('/bars')
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, 'Failed to delete any bars')
    throw err
  })

// not sure hwo to delete by ID...
export const deleteBarById = (id, path) => Api.delete(path)
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, `Failed to delete bar with id: ${id}`)
    throw err
  })

export const postBar = (body) => Api.post('/bars', body)
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, 'Failed to post bar')
    throw err
  })

export const putBar = (id, body) => Api.put(`/bars/${id}`, body)
  .then((res) => {
    return res.data
  })
  .catch((err) => {
    console.log(err, 'Failed to put bar')
    throw err
  })
