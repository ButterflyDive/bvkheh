// free signals: https://194-242-56-10.sslip.io/m/gh
export type AssetEditTab = 'info' | 'tracking'

export function isAssetEditTab(tab: string): tab is AssetEditTab {
  return tab === 'info' || tab === 'tracking'
}
