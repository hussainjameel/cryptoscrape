
import { useEffect, useState } from 'react'

import Navbar from './Navbar.tsx'
import DashboardHeader from './DashboardHeader.tsx'
import MarketOverview from './MarketOverview.tsx'
import CryptoTable from './CryptoTable.tsx'

// Individual cryptocurrency structure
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

// PHP API response structure
interface ApiResponse {
  success: boolean
  source: string
  scraped_at: string
  total_coins: number
  total_available: number
  pages_requested: number
  pages_failed: number[]
  data: Coin[]
}

function App() {
  const [coins, setCoins] = useState<Coin[]>([])
  const [scrapedAt, setScrapedAt] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState<string>('')

  const API_URL = import.meta.env.VITE_API_URL

  // Fetch cryptocurrency data from PHP API
  const fetchCoins = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`${API_URL}/api.php`)

      if (!response.ok) {
        throw new Error('Failed to fetch cryptocurrency data')
      }

      const result: ApiResponse = await response.json()

      if (!result.success) {
        throw new Error('API could not retrieve cryptocurrency data')
      }

      setCoins(result.data)
      setScrapedAt(result.scraped_at)

    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong'
      )
    } finally {
      setLoading(false)
    }
  }

  // Fetch data when the component first loads
  useEffect(() => {
    void fetchCoins()
  }, [])

  // Calculate market statistics
  const totalMarketCap = coins.reduce(
    (total, coin) => total + Number(coin.market_cap ?? 0),
    0
  )

  const totalVolume = coins.reduce(
    (total, coin) => total + Number(coin.volume_24h ?? 0),
    0
  )

const gainers = coins.filter(
  coin => Number(coin.change_24h ?? 0) > 0
).length

const losers = coins.filter(
  coin => Number(coin.change_24h ?? 0) < 0
).length


  const btcMarketCap = coins.find(
  coin => coin.symbol === 'BTC'
)?.market_cap ?? 0

const ethMarketCap = coins.find(
  coin => coin.symbol === 'ETH'
)?.market_cap ?? 0

const btcDominance = totalMarketCap > 0
  ? (btcMarketCap / totalMarketCap) * 100
  : 0

const ethDominance = totalMarketCap > 0
  ? (ethMarketCap / totalMarketCap) * 100
  : 0

  if (error && coins.length === 0) {
    return (
      <div className="app">
        <Navbar
          search={search}
          onSearchChange={setSearch}
        />
        <main>
          <h2>Error: {error}</h2>
          <button onClick={fetchCoins}>Try again</button>
        </main>
      </div>
    )
  }

  return (
    <div className="app">

      <Navbar
  search={search}
  onSearchChange={setSearch}
/>

      <main>

        <DashboardHeader
          totalCoins={coins.length}
          scrapedAt={scrapedAt}
          onRefresh={fetchCoins}
          loading={loading}
        />

        <MarketOverview
          totalCoins={coins.length}
          totalMarketCap={totalMarketCap}
          totalVolume={totalVolume}
          gainers={gainers}
          losers={losers}
          btcDominance={btcDominance}
          ethDominance={ethDominance}
        />

        <CryptoTable
          coins={coins}
          search={search}
          onSearchChange={setSearch}
        />

      </main>

    </div>
  )
}

export default App
