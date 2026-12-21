import { useNavigate } from 'react-router'
import LogForm from '../components/logs/LogForm.jsx'
import { createLog } from '../lib/logsApi.js'
import { createEmptyLog } from '../lib/validateLog.js'

export default function LogCreatePage() {
  const navigate = useNavigate()

  async function handleSubmit(payload) {
    const created = await createLog(payload)
    navigate(`/logs/${created.id}`)
  }

  return (
    <section>
      <h1>새 학습 기록</h1>
      <LogForm
        initialValues={createEmptyLog()}
        onSubmit={handleSubmit}
        submitLabel="등록"
        onCancel={() => navigate('/logs')}
      />
    </section>
  )
}
