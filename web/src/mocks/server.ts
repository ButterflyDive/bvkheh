// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)
