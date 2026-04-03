import { eq } from 'drizzle-orm'
import { orderData } from '../../db/schema'
import { useDb } from '../../utils/db'

type UpdatePayload = {
  product: string
  price: number
  quantity: number
  orderdate: string
}

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<UpdatePayload>(event)
  const db = useDb()

  await db
    .update(orderData)
    .set({
      product: body.product,
      price: body.price,
      quantity: body.quantity,
      orderdate: new Date(body.orderdate),
    })
    .where(eq(orderData.id, id))

  return { ok: true }
})