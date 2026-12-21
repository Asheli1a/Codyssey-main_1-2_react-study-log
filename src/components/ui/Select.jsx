import Field from './Field.jsx'
import { fieldAria } from './fieldAria.js'

// options: [{ value, label }] 형태의 배열
export default function Select({ id, label, required, error, hint, options, ...rest }) {
  return (
    <Field id={id} label={label} required={required} error={error} hint={hint}>
      <select id={id} aria-required={required || undefined} {...fieldAria(id, error, hint)} {...rest}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  )
}
