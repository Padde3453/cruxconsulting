import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { signedContactWebhook, OPENBOT_CONTACT_WEBHOOK_URL } from '../supabase/functions/contact-submit/webhook'

const now = new Date('2026-12-22T22:39:00Z')
const payload = { name: 'Test only', email: 'test@example.com', phone: '+10000000000', company: '', message: 'Grüße — test', timestamp: now.toISOString(), source: 'Crux Consulting Website' }
// Deliberately non-production fixture; never sent to a service.
const fixture = 'test-fixture-not-a-real-signing-secret'
const request = await signedContactWebhook(payload, fixture, 'test-delivery-123', now)
assert.equal(OPENBOT_CONTACT_WEBHOOK_URL, 'https://signal.openbot.run/v1/webhooks/ed2730e9-d121-476b-abe3-426ad07ace9f')
assert.deepEqual(JSON.parse(request.body), { type: 'contact.submitted', occurredAt: now.toISOString(), data: payload })
assert.equal(request.headers['X-OpenBot-Timestamp'], String(now.getTime() / 1000))
assert.equal(request.headers['X-OpenBot-Delivery-Id'], 'test-delivery-123')
const signature = createHmac('sha256', fixture).update(`${now.getTime() / 1000}.test-delivery-123.${request.body}`).digest('hex')
assert.equal(request.headers['X-OpenBot-Signature'], `sha256=${signature}`)
const changed = await signedContactWebhook({ ...payload, message: 'Changed' }, fixture, 'test-delivery-123', now)
assert.notEqual(changed.headers['X-OpenBot-Signature'], request.headers['X-OpenBot-Signature'])
console.log('Contact webhook URL, payload fields, UTF-8 signature and tamper checks passed. No external request sent.')