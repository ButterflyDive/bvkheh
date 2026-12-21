// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useAuth } from '../../auth/useAuth'
import { ALL_NAV_ITEMS, navItemExperimentOn } from '../../hooks/navItems'
import { LayoutEditor } from './LayoutEditor'

export function LayoutSection() {
  const { experimental } = useAuth()
  if (!experimental) return null

  const withheld = ALL_NAV_ITEMS.filter((item) => !navItemExperimentOn(item, experimental)).map((item) => item.id)

  return <LayoutEditor key={withheld.join(',')} withheld={withheld} />
}
