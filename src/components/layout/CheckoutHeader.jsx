import { Bell, Menu, Search, UserRound } from 'lucide-react'

export function CheckoutHeader({ searchTerm, onSearchChange }) {
  return (
    <header className="checkout-header">
      <label className="search-field">
        <Search size={16} aria-hidden="true" />
        <span className="sr-only">Search invoices, purchases or clients</span>
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Find influencers, purchases or clients"
        />
      </label>

      <div className="header-actions">
        <button className="secondary-action" type="button">
          Upgrade
        </button>
        <button className="primary-action compact" type="button">
          Create Campaign
        </button>
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell size={16} />
        </button>
        <button className="avatar-button" type="button" aria-label="Account">
          <UserRound size={16} />
        </button>
        <button className="icon-button menu-button" type="button" aria-label="Open menu">
          <Menu size={17} />
        </button>
      </div>
    </header>
  )
}
