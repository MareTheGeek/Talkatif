export function formatMessageTime(date) {
  return new Date(date).toLocaleTimeString('en-US', {
    month: 'short',
    year: 'numeric',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}
