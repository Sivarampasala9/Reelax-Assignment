import { ArrowLeft } from 'lucide-react'
import { FormField } from '../common/FormField'

const fields = [
  { name: 'companyName', label: 'Company Name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'gstNumber', label: 'GST Number (Optional)', placeholder: 'GST Number' },
  { name: 'panNumber', label: 'PAN Number (Optional)', placeholder: 'PAN Number' },
  { name: 'premise', label: 'Premise' },
  { name: 'street', label: 'Street' },
  { name: 'state', label: 'State', type: 'select', options: ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu'] },
  { name: 'city', label: 'City', type: 'select', options: ['Bengaluru', 'Mumbai', 'New Delhi', 'Chennai'] },
  { name: 'country', label: 'Country', type: 'select', options: ['India', 'United States', 'Singapore'] },
  { name: 'pincode', label: 'Pin Code' },
]

export function BillingForm({ billing, onBillingChange, onSave }) {
  return (
    <section className="billing-panel" aria-labelledby="review-heading">
      <button className="back-link" type="button">
        <ArrowLeft size={14} />
        Back to plans
      </button>

      <div className="panel-copy">
        <h1 id="review-heading">Review your details</h1>
        <p>Billing Information</p>
      </div>

      <form className="billing-form" onSubmit={(event) => event.preventDefault()}>
        {fields.map((field) => (
          <FormField
            key={field.name}
            field={field}
            value={billing[field.name]}
            onChange={(value) => onBillingChange(field.name, value)}
          />
        ))}

        <div className="form-actions">
          <button className="ghost-action" type="button">
            Cancel
          </button>
          <button className="primary-action" type="button" onClick={onSave}>
            Save Details
          </button>
        </div>
      </form>
    </section>
  )
}
