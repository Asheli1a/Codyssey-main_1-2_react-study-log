import Field from './Field.jsx'
import { fieldAria } from './fieldAria.js'

export default function TextInput({ id, label, required, error, hint, type = 'text', ...rest }) {
  return (
    <Field id={id} label={label} required={required} error={error} hint={hint}>
      <input
        id={id}
        type={type}
        aria-required={required || undefined}
        {...fieldAria(id, error, hint)}
        {...rest}
      />
    </Field>
  )
}
