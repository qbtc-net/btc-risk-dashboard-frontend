import { useTranslation } from 'react-i18next'

/**
 * Shown in place of the script-type table and the distribution charts while the
 * aggregate statistics are hidden (AGGREGATE_STATS_HIDDEN in services/config.ts).
 */
export const StatsNotice = () => {
  const { t } = useTranslation()

  return (
    <section role="status" className="panel border-l-2 border-l-accent px-5 py-5 sm:px-6">
      <h2 className="m-0 text-[15px] font-semibold text-fg">{t('dashboard.statsNoticeTitle')}</h2>
      <p className="m-0 mt-1.5 max-w-[760px] text-sm text-fg-muted">{t('dashboard.statsNoticeBody')}</p>
    </section>
  )
}
