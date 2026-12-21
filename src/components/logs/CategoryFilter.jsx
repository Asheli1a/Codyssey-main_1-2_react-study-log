import Select from '../ui/Select.jsx'
import { CATEGORIES } from '../../lib/constants.js'

const OPTIONS = [{ value: '', label: '전체' }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]

// 값은 부모(목록 페이지)가 가진다. 이 컴포넌트는 선택이 바뀌었다는 사실만 onChange로 올려 보낸다.
export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="filter">
      <Select
        id="category-filter"
        label="분류로 보기"
        options={OPTIONS}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
