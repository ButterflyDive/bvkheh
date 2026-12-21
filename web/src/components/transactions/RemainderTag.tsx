// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Tag } from '../common/Tag'

export function RemainderTag({ needsCategory }: { needsCategory: boolean }) {
  return <Tag className="shrink-0" tint={needsCategory ? 'amber' : 'gray'}>Remainder</Tag>
}
