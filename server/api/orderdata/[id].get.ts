import { eq } from 'drizzle-orm'
import { orderData } from '../../db/schema'
import { useDb } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()

  const rows = await db.select().from(orderData).where(eq(orderData.id, id))
  if (!rows[0]) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
  return rows[0]
})