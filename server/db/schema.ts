import { int, mysqlTable, serial, varchar, datetime } from 'drizzle-orm/mysql-core'

export const orderData = mysqlTable('order_data', {
  id: serial('id').primaryKey(),
  product: varchar('product', { length: 255 }).notNull(),
  price: int('price').notNull(),
  quantity: int('quantity').notNull(),
  orderdate: datetime('orderdate').notNull(),
})

export type OrderRow = typeof orderData.$inferSelect
export type NewOrderRow = typeof orderData.$inferInsert