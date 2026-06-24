import { FOOD_OPTIONS, formatDateSelection, type DatePlan } from '../types'

export function buildConfirmMessage(plan: DatePlan): string {
  const food = FOOD_OPTIONS.find((f) => f.id === plan.food)
  return [
    'Miaumorcita confirmó nuestra cita 💕',
    '',
    `📅 ${formatDateSelection(plan.date)}`,
    `🍽️ ${food?.label ?? plan.food}`,
  ].join('\n')
}

function normalizeCallMeBotPhone(phone: string): string {
  return phone.replace(/[\s-]/g, '').replace(/^\+/, '')
}

async function sendViaCallMeBot(phone: string, message: string, apiKey: string): Promise<void> {
  const normalizedPhone = normalizeCallMeBotPhone(phone)
  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('phone', normalizedPhone)
  url.searchParams.set('text', message)
  url.searchParams.set('apikey', apiKey)

  try {
    const response = await fetch(url.toString())
    const text = await response.text()

    if (/invalid|error/i.test(text) && !/queued/i.test(text)) {
      throw new Error('CallMeBot rechazó el mensaje. Revisa el número y la API key.')
    }
    if (/queued/i.test(text)) return
  } catch (error) {
    if (!(error instanceof TypeError)) throw error
    // Sin CORS: disparamos la petición y confiamos en que el servidor la procese
    await fetch(url.toString(), { mode: 'no-cors', method: 'GET' })
    await new Promise((resolve) => setTimeout(resolve, 1800))
  }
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
