import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const quantity = Number(body?.quantity ?? 1)
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) return NextResponse.json({ error: 'Quantity must be between 1 and 20.' }, { status: 400 })
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return NextResponse.json({ error: 'Razorpay is not configured yet.' }, { status: 503 })
  const razorpay = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  const order = await razorpay.orders.create({ amount: 49900 * quantity, currency: 'INR', receipt: `saltico_${Date.now()}`, notes: { product: 'Saltico Triple Refined Iodised Salt', quantity: String(quantity) } })
  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID })
}
