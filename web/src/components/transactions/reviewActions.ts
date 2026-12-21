// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Transaction } from '../../types/graphql'
import { UNCATEGORIZED_CATEGORY_ID } from '../../utils/categoryTint'
import { canSplit, isSplitPart } from '../../utils/splits'

export type ReviewAction = 'split' | 'edit-split' | 'approve'

export function isApprovable(transaction: Transaction) {
  return transaction.category.id !== UNCATEGORIZED_CATEGORY_ID
}

export function reviewActions(transaction: Transaction, canWriteTransactions: boolean): ReviewAction[] {
  const splitAction: ReviewAction[] = !canWriteTransactions ? [] : isSplitPart(transaction) ? ['edit-split'] : canSplit(transaction) ? ['split'] : []
  return isApprovable(transaction) ? [...splitAction, 'approve'] : splitAction
}
