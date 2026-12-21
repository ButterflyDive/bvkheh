// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { SpendingFilterTab } from '../../hooks/useSpendingFilterParams'

export const EXPENSE_TABS: ReadonlyArray<{ value: SpendingFilterTab; label: string }> = [
  { value: 'breakdown', label: 'Breakdown' },
  { value: 'trends', label: 'Trends' },
  { value: 'comparison', label: 'Comparison' },
]
