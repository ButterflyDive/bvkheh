// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function pluralize(count: number, noun: string) {
  return `${count} ${count === 1 ? noun : `${noun}s`}`
}
