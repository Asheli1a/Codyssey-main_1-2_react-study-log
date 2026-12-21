// variant: 'primary' | 'secondary' | 'danger'. loading이면 비활성화하고 진행 중 문구를 보여준다.
export default function Button({
  type = 'button',
  variant = 'primary',
  loading = false,
  loadingText = '처리 중...',
  disabled = false,
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? loadingText : children}
    </button>
  )
}
