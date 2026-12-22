export const OPENBOT_CONTACT_WEBHOOK_URL = 'https://signal.openbot.run/v1/webhooks/ed2730e9-d121-476b-abe3-426ad07ace9f'

// Native OpenBot format: the complete secret is the UTF-8 HMAC key.
export async function signedContactWebhook(
  data: Record<string, unknown>, secret: string, deliveryId: string,
  now = new Date(),
) {
  const timestamp = String(Math.floor(now.getTime() / 1000))
  const body = JSON.stringify({ type: 'contact.submitted', occurredAt: now.toISOString(), data })
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const bytes = await crypto.subtle.sign('HMAC', key,
    encoder.encode(`${timestamp}.${deliveryId}.${body}`))
  const signature = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
  return {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-OpenBot-Timestamp': timestamp,
      'X-OpenBot-Delivery-Id': deliveryId,
      'X-OpenBot-Signature': `sha256=${signature}`,
    },
    body,
  }
}