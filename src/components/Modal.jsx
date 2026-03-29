import React from "react"

const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate bg-slate/80 p-6 shadow-xl backdrop-blur">
        {children}
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-full border border-slate py-2 text-sm text-snow transition hover:border-neon"
          >
            Close
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default Modal
