export const validatePhoneNumber = (phoneNumber) => {
  const regex = /^\+46\d{9,10}$/
  const normalized = normalize(phoneNumber)
  return regex.test(normalized)
}

export const normalize = (text) => {
  let normalized = text.replaceAll('-', '')
  normalized = text.replaceAll(' ', '')
  return normalized
}

export const validateEmail = (email) => {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const trimmed = email.trim()
  return regex.test(trimmed)
}

export const validateFirstName = (firstName) => {
  // matches any unicode letter
  const regex = /^\p{L}+([-']?\p{L}+)?$/u
  return regex.test(firstName)
}

export const validateLastName = (lastName) => {
  // matches any unicode letter
  const regex = /^\p{L}+([ -']\p{L}+)*$/u
  return regex.test(lastName)
}
