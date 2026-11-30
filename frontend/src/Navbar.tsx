
import './Navbar.css'

  interface NavbarProps {
    search: string
    onSearchChange: (value: string) => void
  }

function Navbar({ search, onSearchChange }: NavbarProps) {
console.log('Search value:', search)
  return (
    <header className="navbar">

      {/* Logo */}
      <div className="navbar-brand">
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          aria-hidden="true"
        >
          <rect width="26" height="26" rx="6" fill="#E8B64C" />
          <path
            d="M7 9h12M7 13h8M7 17h10"
            stroke="#0D1117"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <span>CryptoScrape</span>
      </div>

      {/* Navigation */}
      <nav className="nav-links">
        <a href="#overview" className="active">Overview</a>
        <a href="#cryptocurrencies">Cryptocurrencies</a>
        <a href="#about">About</a>
      </nav>

      {/* Flexible space */}
      <div className="navbar-spacer"></div>

      {/* Search */}
      <label className="navbar-search">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l3.5 3.5" />
        </svg>
        
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search cryptocurrencies..."
        />

        <kbd>/</kbd>
      </label>

      {/* Theme toggle */}
      <button className="theme-toggle" aria-label="Toggle theme">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M13.5 9.5A5.5 5.5 0 016.5 2.5a5.5 5.5 0 107 7z" />
        </svg>
      </button>

    </header>
  )
}

export default Navbar
