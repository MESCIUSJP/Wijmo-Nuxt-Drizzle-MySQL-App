import mysql from 'mysql2/promise'
import { drizzle } from 'drizzle-orm/mysql2'

export function useDb() {
  const config = useRuntimeConfig()
  const pool = mysql.createPool({
    uri: config.databaseUrl!, // runtimeConfigから取得（サーバーのみ）
    connectionLimit: 10,
  })

  return drizzle({ client: pool })
}