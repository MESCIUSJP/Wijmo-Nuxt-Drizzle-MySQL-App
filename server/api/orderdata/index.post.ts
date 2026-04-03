import { orderData } from '../../db/schema'
import { useDb } from '../../utils/db'

type CreatePayload = {
  product: string
  price: number
  quantity: number
  orderdate: string // ISO想定
}

export default defineEventHandler(async (event) => {
  const body = await readBody<CreatePayload>(event)
  const db = useDb()

  const inserted = await db
    .insert(orderData)
    .values({
      product: body.product,
      price: body.price,
      quantity: body.quantity,
      orderdate: new Date(body.orderdate),
    })

  return { ok: true, inserted }
})