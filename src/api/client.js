
import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

let TOKENS = { access: null, refresh: null }
async function load(){ try{ const s = await SecureStore.getItemAsync('swifft_tokens'); if(s){ TOKENS = JSON.parse(s) } }catch{} }
load()

export const setTokens = async (a,r) => {
  TOKENS.access=a; TOKENS.refresh=r
  try{ await SecureStore.setItemAsync('swifft_tokens', JSON.stringify(TOKENS)) }catch{}
}
export const getAccess = () => TOKENS.access
export const getRefresh = () => TOKENS.refresh
export const clearTokens = async () => { TOKENS={access:null,refresh:null}; try{ await SecureStore.deleteItemAsync('swifft_tokens') }catch{} }

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api',
})

api.interceptors.request.use((config) => {
  const tok = getAccess()
  if (tok) config.headers.Authorization = `Bearer ${tok}`
  return config
})

let refreshing = null
api.interceptors.response.use(r=>r, async (err) => {
  const original = err.config || {}
  if(err.response && err.response.status === 401 && !original.__retry){
    original.__retry = true
    if(!refreshing){
      const rt = getRefresh()
      if(!rt){ await clearTokens(); return Promise.reject(err) }
      const baseURL = (process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api')
      refreshing = fetch(baseURL + '/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: rt })
      }).then(r=>r.json()).then(async tok => {
        await setTokens(tok.access_token, tok.refresh_token)
        refreshing = null
        return tok.access_token
      }).catch(async e=>{ await clearTokens(); refreshing = null; throw e })
    }
    const at = await refreshing
    original.headers = original.headers || {}
    original.headers.Authorization = 'Bearer ' + at
    return api(original)
  }
  return Promise.reject(err)
})

export const Auth = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  me: () => api.get('/auth/me'),
}
export const Files = {
  presign: (filename, content_type='application/octet-stream') => api.get('/files/presign', { params: { filename, content_type } }),
}
export const DriverDocs = {
  list: () => api.get('/driver-docs'),
  add: (payload) => api.post('/driver-docs', payload),
}
export const Quote = {
  make: (payload) => api.post('/quote', payload),
}
export const Payments = {
  intent: (amount_cents, currency='usd') => api.post(`/payments/intent?amount_cents=${amount_cents}&currency=${currency}`),
}
export default api
