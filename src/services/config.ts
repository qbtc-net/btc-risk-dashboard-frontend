// API Configuration
// This function ensures we always get the current API base URL from the store
// Note: This is called at runtime, so it will always use the latest value from localStorage
import { useSettingsStore } from '../stores/settingsStore'

// Build-time switch: hide the network-wide figures (supply, address and exposure
// totals, the script-type table and the distribution charts) and show a notice
// in their place. Search, the latest blocks/UTXOs/addresses, the BTC price and
// the block height are not affected. Set VITE_HIDE_AGGREGATE_STATS=true and rebuild.
export const AGGREGATE_STATS_HIDDEN = import.meta.env.VITE_HIDE_AGGREGATE_STATS === 'true'

export const getApiBaseUrl = (): string => {
  return useSettingsStore.getState().apiBaseUrl
}

