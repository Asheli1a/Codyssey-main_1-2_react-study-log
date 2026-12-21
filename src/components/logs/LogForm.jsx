import { useRef, useState } from 'react'
import Button from '../ui/Button.jsx'
import TextInput from '../ui/TextInput.jsx'
import TextArea from '../ui/TextArea.jsx'
import Select from '../ui/Select.jsx'
import ContentPreview from './ContentPreview.jsx'
import { CATEGORIES, TITLE_MAX_LENGTH } from '../../lib/constants.js'
import { validateLog, toPayload } from '../../lib/validateLog.js'

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }))
const FIELD_ORDER = ['title', 'category', 'study_minutes', 'studied_on', 'content']

// 등록과 수정이 함께 쓰는 폼. 입력값은 controlled input으로 이 컴포넌트의 state에 둔다.
// 저장 방법(onSubmit)은 부모 페이지가 정하고, 폼은 검증과 진행 중·실패 표시만 맡는다.
export default function LogForm({ initialValues, onSubmit, submitLabel, onCancel }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateLog(values)
    setErrors(nextErrors)

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name])
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit(toPayload(values))
    } catch (error) {
      setSubmitError(error?.message || '저장에 실패했습니다. 다시 시도하세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const errorCount = Object.keys(errors).length

  return (
    <form ref={formRef} className="log-form" onSubmit={handleSubmit} noValidate>
      {errorCount > 0 && (
        <p className="form-error" role="alert">
          입력값 {errorCount}개를 확인하세요.
        </p>
      )}
      {submitError && (
        <p className="form-error" role="alert">
          저장하지 못했습니다: {submitError}
        </p>
      )}

      <TextInput
        id="log-title"
        name="title"
        label="제목"
        required
        maxLength={TITLE_MAX_LENGTH + 20}
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        hint={`${values.title.trim().length}/${TITLE_MAX_LENGTH}자`}
      />
      <div className="field-row">
        <Select
          id="log-category"
          name="category"
          label="분류"
          required
          options={CATEGORY_OPTIONS}
          value={values.category}
          onChange={handleChange}
          error={errors.category}
        />
        <TextInput
          id="log-minutes"
          name="study_minutes"
          label="학습 시간(분)"
          required
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          value={values.study_minutes}
          onChange={handleChange}
          error={errors.study_minutes}
        />
        <TextInput
          id="log-date"
          name="studied_on"
          label="학습한 날짜"
          required
          type="date"
          value={values.studied_on}
          onChange={handleChange}
          error={errors.studied_on}
        />
      </div>
      <TextArea
        id="log-content"
        name="content"
        label="내용"
        required
        value={values.content}
        onChange={handleChange}
        error={errors.content}
      />
      <ContentPreview content={values.content} />

      <div className="actions">
        <Button type="submit" loading={isSubmitting} loadingText="저장 중...">
          {submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          취소
        </Button>
      </div>
    </form>
  )
}
