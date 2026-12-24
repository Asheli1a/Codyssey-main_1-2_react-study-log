export const PASSWORD_MIN_LENGTH = 8

// 로그인할 때는 길이를 검사하지 않는다. 맞는 비밀번호인지는 서버가 판단한다.
export function validateAuth({ email, password }, isSignUp) {
  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = '이메일 주소를 정확히 입력하세요.'
  if (!password) errors.password = '비밀번호를 입력하세요.'
  else if (isSignUp && password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `비밀번호는 ${PASSWORD_MIN_LENGTH}자 이상 입력하세요.`
  }
  return errors
}
