// Utility per mostrare toast in modo globale
export function useToast() {
  function showToast(message, type = 'info', duration = 4000) {
    const event = new CustomEvent('show-toast', {
      detail: { message, type, duration }
    })
    window.dispatchEvent(event)
  }

  function showSuccess(message, duration = 4000) {
    showToast(message, 'success', duration)
  }

  function showError(message, duration = 5000) {
    showToast(message, 'error', duration)
  }

  function showWarning(message, duration = 4000) {
    showToast(message, 'warning', duration)
  }

  function showInfo(message, duration = 4000) {
    showToast(message, 'info', duration)
  }

  return {
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo
  }
}