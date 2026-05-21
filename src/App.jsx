import { useMemo, useState } from 'react'
import { CheckoutHeader } from './components/layout/CheckoutHeader'
import { BillingForm } from './components/checkout/BillingForm'
import { OrderSummary } from './components/checkout/OrderSummary'
import { MobileSummaryBar } from './components/checkout/MobileSummaryBar'
import { Toast } from './components/common/Toast'
import { calculateOrderTotals } from './utils/pricing'

const initialBilling = {
  companyName: 'Astrynas',
  email: 'billing@astrynas.com',
  gstNumber: '',
  panNumber: '',
  premise: 'Premium Tower, 8th floor',
  street: 'Street 24, Tech Park',
  state: 'Karnataka',
  city: 'Bengaluru',
  country: 'India',
  pincode: '560001',
}

function App() {
  const [billing, setBilling] = useState(initialBilling)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20')
  const [walletApplied, setWalletApplied] = useState(false)
  const [toast, setToast] = useState('')

  const totals = useMemo(
    () => calculateOrderTotals({ selectedCoupon, walletApplied }),
    [selectedCoupon, walletApplied],
  )

  function handleBillingChange(field, value) {
    setBilling((current) => ({ ...current, [field]: value }))
  }

  function handleSaveDetails() {
    setToast('Billing details saved')
  }

  function handleProceed() {
    setToast('Payment flow ready')
  }

  return (
    <main className="checkout-page">
      <CheckoutHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <section className="checkout-shell" aria-label="Plan checkout">
        <div className="checkout-grid">
          <BillingForm
            billing={billing}
            onBillingChange={handleBillingChange}
            onSave={handleSaveDetails}
          />
          <OrderSummary
            totals={totals}
            selectedCoupon={selectedCoupon}
            walletApplied={walletApplied}
            onCouponChange={setSelectedCoupon}
            onWalletToggle={() => setWalletApplied((applied) => !applied)}
            onProceed={handleProceed}
          />
        </div>
      </section>

      <MobileSummaryBar total={totals.totalDue} onProceed={handleProceed} />
      <Toast message={toast} onClear={() => setToast('')} />
    </main>
  )
}

export default App
