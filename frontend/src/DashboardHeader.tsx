
import './DashboardHeader.css'

interface DashboardHeaderProps {
  totalCoins: number
  scrapedAt: string
  onRefresh: () => void
  loading: boolean
}

function DashboardHeader({
  totalCoins,
  scrapedAt,
  onRefresh,
  loading
}: DashboardHeaderProps) {
  return (
    <div className="dashboard-header">
      <div>
        <h1>Market overview</h1>

        <p>
          {totalCoins} assets tracked ·
          {' '}Scraped {scrapedAt} ·
          {' '}Source: CoinMarketCap
        </p>
      </div>

      <button
        className="refresh-button"
        onClick={onRefresh}
        disabled={loading}
      >
        {loading ? 'Refreshing...' : '↻ Refresh data'}
      </button>
    </div>
  )
}

export default DashboardHeader
