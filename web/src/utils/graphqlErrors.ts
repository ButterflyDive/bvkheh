// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function isInvalidGlobalIDError(error: { message: string } | undefined): boolean {
  return error?.message.toLowerCase().includes('invalid global id') ?? false
}
