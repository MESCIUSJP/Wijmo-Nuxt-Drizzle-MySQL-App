import { orderData } from '../../db/schema'
import { useDb } from '../../utils/db'

export default defineEventHandler(async () => {
  const db = useDb()
  return await db.select().from(orderData)
})