import { CheckCircle2, CreditCard, ShieldCheck, Tag, WalletCards } from 'lucide-react'
import { formatCurrency } from '../../utils/pricing'
import { CouponOption } from '../common/CouponOption'

const coupons = [
  {
    id: 'WELCOME20',
    label: 'WELCOME20',
    description: '20% off on your first month',
  },
  {
    id: 'ANNUAL50',
    label: 'ANNUAL50',
    description: '50% off annual plans',
  },
]

export function OrderSummary({
  totals,
  selectedCoupon,
  walletApplied,
  onCouponChange,
  onWalletToggle,
  onProceed,
}) {
  return (
    <aside className="summary-panel" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Order Summary</h2>

      <div className="selected-plan">
        <div>
          <strong>{formatCurrency(totals.planPrice)}</strong>
          <span>/month</span>
          <small>Includes 5,000 credits/mo</small>
        </div>
        <div className="plan-name">
          <span>Selected Plan</span>
          <b>Startup</b>
        </div>
      </div>

      <button className="upgrade-strip" type="button">
        <ShieldCheck size={15} />
        Upgrade to Growth Plan
      </button>

      <div className="summary-section wallet-row">
        <div>
          <WalletCards size={16} />
          <span>
            Wallet Balance
            <small>{formatCurrency(totals.walletBalance)} available</small>
          </span>
        </div>
        <button type="button" onClick={onWalletToggle}>
          {walletApplied ? 'Remove' : 'Apply'}
        </button>
      </div>

      <div className="summary-section coupon-section">
        <div className="section-title">
          <Tag size={16} />
          <span>Apply Coupon</span>
        </div>
        <label className="coupon-input">
          <span className="sr-only">Coupon code</span>
          <input placeholder="Enter coupon code" />
          <button type="button">Apply</button>
        </label>
        <div className="coupon-list" role="radiogroup" aria-label="Available coupons">
          {coupons.map((coupon) => (
            <CouponOption
              key={coupon.id}
              coupon={coupon}
              checked={selectedCoupon === coupon.id}
              onChange={() => onCouponChange(coupon.id)}
            />
          ))}
        </div>
      </div>

      <div className="price-lines">
        <div>
          <span>Subtotal</span>
          <b>{formatCurrency(totals.subtotal)}</b>
        </div>
        <div>
          <span>Tax (18% GST)</span>
          <b>{formatCurrency(totals.tax)}</b>
        </div>
        {totals.discount > 0 && (
          <div className="discount-line">
            <span>Coupon discount</span>
            <b>-{formatCurrency(totals.discount)}</b>
          </div>
        )}
        {totals.walletCredit > 0 && (
          <div className="discount-line">
            <span>Wallet credit</span>
            <b>-{formatCurrency(totals.walletCredit)}</b>
          </div>
        )}
      </div>

      <div className="total-row">
        <span>Total due today</span>
        <strong>{formatCurrency(totals.totalDue)}</strong>
      </div>

      <button className="primary-action full-width" type="button" onClick={onProceed}>
        <CreditCard size={16} />
        Proceed to Payment
      </button>

      <p className="secure-note">
        <CheckCircle2 size={14} />
        Secured checkout with encrypted billing data.
      </p>
    </aside>
  )
}
