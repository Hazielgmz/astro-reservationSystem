export function formatHorario(fecha: string, horaInicio: string): string {
  const date = new Date(`${fecha}T${horaInicio}`)
  return date.toLocaleDateString('es-MX', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }) + ' ' + date.toLocaleTimeString('es-MX', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}
