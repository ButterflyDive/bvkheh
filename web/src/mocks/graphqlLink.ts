// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { graphql } from 'msw'

export const api = graphql.link(`${import.meta.env.BASE_URL}query`)
