"use client"

import * as React from "react"
import { ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription } from "./toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

// Добавил duration сюда
type ToastProps = {
  title?: string
  description?: string
  variant?: "default" | "destructive"
  duration?: number
}

const ToastContext = React.createContext<{ toast: (props: ToastProps) => void }>({
  toast: () => {},
})

export function useToast() {
  return React.useContext(ToastContext)
}

export function Toaster() {
  const [toasts, setToasts] = React.useState<ToastProps[]>([])

  const toast = React.useCallback((props: ToastProps) => {
    setToasts((prev) => [...prev.slice(-TOAST_LIMIT + 1), props])
    setTimeout(() => setToasts((prev) => prev.slice(1)), TOAST_REMOVE_DELAY)
  }, [])

  return (
    <ToastProvider>
      <ToastContext.Provider value={{ toast }}>
        {toasts.map((t, i) => (
          // Пробрасываем duration (если undefined — это нормально)
          <Toast key={i} variant={t.variant} duration={t.duration}>
            <ToastTitle>{t.title}</ToastTitle>
            <ToastDescription>{t.description}</ToastDescription>
          </Toast>
        ))}
        <ToastViewport />
      </ToastContext.Provider>
    </ToastProvider>
  )
}
