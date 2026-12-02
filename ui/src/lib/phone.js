import { initState } from 'imp/state'

const PHONE_QUERY = '(max-width: 47.99rem)'

export const initPhoneState = (self) => {
  const query = globalThis.matchMedia(PHONE_QUERY)
  const phone = initState(self, 'rfm.phone', query.matches)
  query.addEventListener('change', (event) => phone.set(event.matches), {
    signal: self.abortSignal,
  })
  return phone
}
