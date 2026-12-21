// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const jsonResponse = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } })
