import mysql, { type Pool } from "mysql2/promise"

declare global {
  // eslint-disable-next-line no-var
  var lkbbMysqlPool: Pool | undefined
}

/*
 * Database production (TiDB Cloud, Aiven, dsb.) umumnya mewajibkan
 * koneksi TLS. Aktifkan dengan DB_SSL=true di environment Vercel.
 */
const useSsl = process.env.DB_SSL === "true"

const pool =
  globalThis.lkbbMysqlPool ??
  mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "lkbb_voting_pasopati",
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
    queueLimit: 0,
    ...(useSsl
      ? { ssl: { minVersion: "TLSv1.2" as const } }
      : {}),
  })

if (process.env.NODE_ENV !== "production") {
  globalThis.lkbbMysqlPool = pool
}

export default pool