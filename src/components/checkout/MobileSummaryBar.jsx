import { CreditCard } from 'lucide-react'
import { formatCurrency } from '../../utils/pricing'

export function MobileSummaryBar({ total, onProceed }) {
  return (
    <div className="mobile-summary-bar">
      <div>
        <span>Total due</span>
        <strong>{formatCurrency(total)}</strong>
      </div>
      <button className="primary-action" type="button" onClick={onProceed}>
        <CreditCard size={16} />
        Pay
      </button>
    </div>
  )
}
