import { ChevronDown } from 'lucide-react'

export function FormField({ field, value, onChange }) {
  const id = `billing-${field.name}`

  return (
    <label className="form-field" htmlFor={id}>
      <span>{field.label}</span>
      <div className="field-control">
        {field.type === 'select' ? (
          <>
            <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </>
        ) : (
          <input
            id={id}
            type={field.type || 'text'}
            value={value}
            placeholder={field.placeholder || field.label}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
      </div>
    </label>
  )
}
