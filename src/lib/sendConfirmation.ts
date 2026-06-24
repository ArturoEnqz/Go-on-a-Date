import { FOOD_OPTIONS, formatDateSelection, type DatePlan } from '../types'

export function buildConfirmMessage(plan: DatePlan): string {
  const food = FOOD_OPTIONS.find((f) => f.id === plan.food)
  return [
    '¡Miaumorcita confirmó la cita! 💕',
    '',
    `📅 ${formatDateSelection(plan.date)}`,
    `🍽️ ${food?.label ?? plan.food}`,
    '',
    'Enviado desde tu invitación especial ✨',
  ].join('\n')
}

async function sendViaCallMeBot(phone: string, message: string, apiKey: string): Promise<void> {
  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('phone', phone)
  url.searchParams.set('text', message)
  url.searchParams.set('apikey', apiKey)

  await fetch(url.toString(), { mode: 'no-cors', method: 'GET' })
  await new Promise((resolve) => setTimeout(resolve, 1800))
}

export async function sendConfirmation(plan: DatePlan): Promise<void> {
  const message = buildConfirmMessage(plan)
  const callMeBotPhone = import.meta.env.VITE_CALLMEBOT_PHONE
  const callMeBotKey = import.meta.env.VITE_CALLMEBOT_API_KEY

  if (!callMeBotKey || !callMeBotPhone) {
    throw new Error('Falta configurar VITE_CALLMEBOT_API_KEY. Ver CONFIGURACION-WHATSAPP.md')
  }

  await sendViaCallMeBot(callMeBotPhone, message, callMeBotKey)
}
