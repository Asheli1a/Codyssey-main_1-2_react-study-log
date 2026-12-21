import Field from './Field.jsx'
import { fieldAria } from './fieldAria.js'

export default function TextArea({ id, label, required, error, hint, rows = 6, ...rest }) {
  return (
    <Field id={id} label={label} required={required} error={error} hint={hint}>
      <textarea
        id={id}
        rows={rows}
        aria-required={required || undefined}
        {...fieldAria(id, error, hint)}
        {...rest}
      />
    </Field>
  )
}
