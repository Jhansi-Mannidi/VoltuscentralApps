export const ALLOWED_EMAIL = 'sasi@voltuswave.com'
export const ALLOWED_PASSWORD = 'Apple#123'
export const DISPLAY_NAME = 'Sasi'
export const SESSION_KEY = 'voltuswave.session'

export function isAllowedEmail(value) {
  return String(value || '').trim().toLowerCase() === ALLOWED_EMAIL.toLowerCase()
}

export function isValidCredentials(email, password) {
  return isAllowedEmail(email) && password === ALLOWED_PASSWORD
}
