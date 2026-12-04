import { useContext } from 'react'
import './Toast.css'
import { StoreContext } from '../../context/StoreContext'

const Toast = () => {
  const { toast } = useContext(StoreContext)
  if (!toast) return null
  const icon = toast.type === 'error' ? '⚠️' : toast.type === 'info' ? 'ℹ️' : '✅'

  return (
    <div className={`toast ${toast.type}`} key={toast.id} role="status">
      <span>{icon}</span>
      {toast.message}
    </div>
  )
}

export default Toast
