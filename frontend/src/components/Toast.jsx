import { useEffect } from 'react'
import { CheckCircle2, X, XCircle } from 'lucide-react'

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(onDismiss, 4500)
    return () => window.clearTimeout(timeout)
  }, [toast, onDismiss])

  if (!toast) return null
  const Icon = toast.type === 'success' ? CheckCircle2 : XCircle
  return (
    <div className={`toast toast-${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'} key={toast.id}>
      <Icon size={18} />
      <span>{toast.message}</span>
      <button type="button" className="toast-dismiss" onClick={onDismiss} aria-label="Dismiss notification"><X size={16} /></button>
    </div>
  )
}

export default Toast
