import { eq } from 'drizzle-orm'
import { orderData } from '../../db/schema'
import { useDb } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()

  await db.delete(orderData).where(eq(orderData.id, id))
  return { ok: true }
})