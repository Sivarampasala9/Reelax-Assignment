export function CouponOption({ coupon, checked, onChange }) {
  return (
    <label className="coupon-option">
      <span>
        <b>{coupon.label}</b>
        <small>{coupon.description}</small>
      </span>
      <input type="radio" checked={checked} onChange={onChange} name="coupon" />
    </label>
  )
}
