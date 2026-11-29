import './MarketOverview.css'

interface MarketOverviewProps {
  totalCoins: number
  totalMarketCap: number
  totalVolume: number
  gainers: number
  losers: number
  btcDominance: number
  ethDominance: number
}

function MarketOverview({
  totalCoins,
  totalMarketCap,
  totalVolume,
  gainers,
  losers,
  btcDominance,
  ethDominance
}: MarketOverviewProps) {

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2
    }).format(value)
  }

  const othersDominance = Math.max(
    0,
    100 - btcDominance - ethDominance
  )

  const totalBreadth = gainers + losers

  const gainersPercentage = totalBreadth > 0
    ? (gainers / totalBreadth) * 100
    : 0

  const losersPercentage = totalBreadth > 0
    ? (losers / totalBreadth) * 100
    : 0

      
  return (
    <section className="market-overview">

      {/* Total Market Cap */}
      <div className="stat-card">
        <div className="stat-label">Total market cap</div>
        <div className="stat-value">
          {formatCurrency(totalMarketCap)}
        </div>
        <div className="stat-subtitle">
          Sum of {totalCoins} tracked assets
        </div>
      </div>

      {/* Trading Volume */}
      <div className="stat-card">
        <div className="stat-label">24h trading volume</div>
        <div className="stat-value">
          {formatCurrency(totalVolume)}
        </div>
        <div className="stat-subtitle">
          Sum of {totalCoins} tracked assets
        </div>
      </div>

      {/* Dominance */}
      <div className="stat-card">
        <div className="stat-label">Dominance</div>

        <div className="stat-value">
          BTC {btcDominance.toFixed(1)}%
        </div>

        <div className="stat-bar">
          <div
            className="dominance-btc"
            style={{ width: `${btcDominance}%` }}
          />

          <div
            className="dominance-eth"
            style={{ width: `${ethDominance}%` }}
          />

          <div
            className="dominance-others"
            style={{ width: `${othersDominance}%` }}
          />
        </div>

        <div className="stat-subtitle">
          ETH {ethDominance.toFixed(1)}% · Others {othersDominance.toFixed(1)}%
        </div>
      </div>

      {/* Market Breadth */}
      <div className="stat-card">
        <div className="stat-label">24h breadth</div>

        <div className="stat-value breadth-value">
          <span className="positive">{gainers} up</span>
          <span className="breadth-divider"> / </span>
          <span className="negative">{losers} down</span>
        </div>

        <div className="stat-bar">
          <div
            className="breadth-up"
            style={{ width: `${gainersPercentage}%` }}
          />

          <div
            className="breadth-down"
            style={{ width: `${losersPercentage}%` }}
          />
        </div>

        <div className="stat-subtitle">
          Gainers vs losers, last 24h
        </div>
      </div>

    </section>
  )
}

export default MarketOverview