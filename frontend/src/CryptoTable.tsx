
import { useState } from 'react'
import './CryptoTable.css'

interface Coin {
  id: number
  rank: number
  name: string
  symbol: string
  price: number
  market_cap?: number
  volume_24h?: number
  percent_change_1h?: number
  percent_change_24h?: number
  percent_change_7d?: number
  circulating_supply?: number
}

interface CryptoTableProps {
  coins: Coin[]
}

type FilterType = 'All' | 'Gainers' | 'Losers' | 'Top 10' | 'Stablecoins'

type SortType = 'rank' | 'price' | 'market_cap'

function CryptoTable({ coins }: CryptoTableProps) {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<FilterType>('All')
  const [sortBy, setSortBy] = useState<SortType>('rank')

  const stablecoins = [
    'USDT', 'USDC', 'DAI', 'USDE', 'USDS', 'USDE'
  ]

  // Search coins by name or symbol
  const searchedCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  // Apply selected filter
  const filteredCoins = searchedCoins.filter(coin => {
    const change = Number(coin.percent_change_24h ?? 0)

    switch (activeFilter) {
      case 'Gainers':
        return change > 0

      case 'Losers':
        return change < 0

      case 'Top 10':
        return coin.rank <= 10

      case 'Stablecoins':
        return stablecoins.includes(coin.symbol.toUpperCase())

      default:
        return true
    }
  })

  // Sort the filtered coins
  const sortedCoins = [...filteredCoins].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return b.price - a.price

      case 'market_cap':
        return (b.market_cap ?? 0) - (a.market_cap ?? 0)

      default:
        return a.rank - b.rank
    }
  })

  const formatCurrency = (value?: number) => {
    if (value == null) return '—'

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: value < 1 ? 4 : 2
    }).format(value)
  }

  const formatCompact = (value?: number) => {
    if (value == null) return '—'

    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatPercentage = (value?: number) => {
    if (value == null) return '—'

    if (value > 0) return `▲ ${value.toFixed(2)}%`
    if (value < 0) return `▼ ${Math.abs(value).toFixed(2)}%`

    return '0.00%'
  }

  const getChangeClass = (value?: number) => {
    if (value == null || value === 0) return 'neutral'

    return value > 0 ? 'positive' : 'negative'
  }

  const filters: FilterType[] = [
    'All', 'Gainers', 'Losers', 'Top 10', 'Stablecoins'
  ]

  return (
    <section className="crypto-table-section">

      {/* Table Toolbar */}
      <div className="table-toolbar">

        <label className="table-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Filter by name or symbol"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </label>

        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter}
              className={`chip ${activeFilter === filter ? 'selected' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="sort-controls">
          <span className="sort-label">Sort by</span>

          <button
            className={`chip ${sortBy === 'rank' ? 'selected' : ''}`}
            onClick={() => setSortBy('rank')}
          >
            Rank
          </button>

          <button
            className={`chip ${sortBy === 'price' ? 'selected' : ''}`}
            onClick={() => setSortBy('price')}
          >
            Price
          </button>

          <button
            className={`chip ${sortBy === 'market_cap' ? 'selected' : ''}`}
            onClick={() => setSortBy('market_cap')}
          >
            Market cap
          </button>
        </div>

      </div>

      {/* Cryptocurrency Table */}
      <div className="table-scroll">
        <table className="crypto-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Cryptocurrency</th>
              <th>Price</th>
              <th>1h %</th>
              <th>24h %</th>
              <th>7d %</th>
              <th>Market cap</th>
              <th>24h volume</th>
              <th>Circulating supply</th>
            </tr>
          </thead>

          <tbody>
            {sortedCoins.map(coin => (
              <tr key={coin.id}>

                <td>{coin.rank}</td>

                <td>
                  <div className="coin-info">
                    <span className="coin-icon">
                      {coin.symbol.slice(0, 2)}
                    </span>

                    <span className="coin-name">{coin.name}</span>
                    <span className="coin-symbol">{coin.symbol}</span>
                  </div>
                </td>

                <td className="price-cell">
                  {formatCurrency(coin.price)}
                </td>

                <td className={getChangeClass(coin.percent_change_1h)}>
                  {formatPercentage(coin.percent_change_1h)}
                </td>

                <td className={getChangeClass(coin.percent_change_24h)}>
                  {formatPercentage(coin.percent_change_24h)}
                </td>

                <td className={getChangeClass(coin.percent_change_7d)}>
                  {formatPercentage(coin.percent_change_7d)}
                </td>

                <td>{formatCurrency(coin.market_cap)}</td>

                <td>{formatCurrency(coin.volume_24h)}</td>

                <td>
                  {formatCompact(coin.circulating_supply)} {coin.symbol}
                </td>

              </tr>
            ))}

            {sortedCoins.length === 0 && (
              <tr>
                <td colSpan={9} className="empty-message">
                  No cryptocurrencies found.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {sortedCoins.length} of {coins.length} cryptocurrencies
      </div>

    </section>
  )
}

export default CryptoTable
