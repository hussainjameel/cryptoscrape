
import { useState, useEffect } from 'react'
import './CryptoTable.css'

interface Coin {
  id: number
  rank: number
  name: string
  symbol: string
  price: number
  market_cap?: number
  volume_24h?: number
  change_1h?: number
  change_24h?: number
  change_7d?: number
  circulating_supply?: number
}

interface CryptoTableProps {
  coins: Coin[]
  search: string
  onSearchChange: (value: string) => void
}

type FilterType = 'All' | 'Gainers' | 'Losers' | 'Top 10' | 'Stablecoins'

type SortType = 'rank' | 'price' | 'market_cap'

function CryptoTable({ coins, search, onSearchChange }: CryptoTableProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All')
  const [sortBy, setSortBy] = useState<SortType>('rank')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
  setCurrentPage(1)
}, [search, activeFilter, sortBy])

const coinsPerPage = 10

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
    const change = Number(coin.change_24h ?? 0)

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

  const totalPages = Math.ceil(
  sortedCoins.length / coinsPerPage
)

const startIndex = (currentPage - 1) * coinsPerPage

const paginatedCoins = sortedCoins.slice(
  startIndex,
  startIndex + coinsPerPage
)


const formatCurrency = (value?: number) => {
  if (value == null) return '—'

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value < 1 ? 4 : 2
  }).format(value)

  return (
    <span className="currency-value">
      {formatted}
    </span>
  )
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
            onChange={event => onSearchChange(event.target.value)}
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
            {paginatedCoins.map(coin => (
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

                <td className={getChangeClass(coin.change_1h)}>
                  {formatPercentage(coin.change_1h)}
                </td>

                <td className={getChangeClass(coin.change_24h)}>
                  {formatPercentage(coin.change_24h)}
                </td>

                <td className={getChangeClass(coin.change_7d)}>
                  {formatPercentage(coin.change_7d)}
                </td>

                <td>{formatCurrency(coin.market_cap)}</td>

                <td>{formatCurrency(coin.volume_24h)}</td>

                <td>
                  {formatCompact(coin.circulating_supply)}{' '}
  <span className="coin-symbol">{coin.symbol}</span>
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

  <span>
    Showing {sortedCoins.length === 0 ? 0 : startIndex + 1}
    {'–'}
    {Math.min(startIndex + coinsPerPage, sortedCoins.length)}
    {' '}of {sortedCoins.length}
  </span>

  <div className="pagination">

    <button
      className="chip"
      disabled={currentPage === 1}
      onClick={() => setCurrentPage(currentPage - 1)}
    >
      Previous
    </button>

    {Array.from(
      { length: totalPages },
      (_, index) => index + 1
    ).map(page => (
      <button
        key={page}
        className={`chip ${currentPage === page ? 'selected' : ''}`}
        onClick={() => setCurrentPage(page)}
      >
        {page}
      </button>
    ))}

    <button
      className="chip"
      disabled={currentPage === totalPages || totalPages === 0}
      onClick={() => setCurrentPage(currentPage + 1)}
    >
      Next
    </button>

  </div>

</div>

    </section>
  )
}

export default CryptoTable
