import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";

export interface CloudRow {
  id: string;
  created_at: string;
}

export interface CloudPayload {
  iv: string;
  salt: string;
  payload: string;
}

function cleanPiece(value: unknown, max: number): string | null {
  if (typeof value !== "string" || value.length < 8 || value.length > max) return null;
  if (!/^[A-Za-z0-9+/=]+$/.test(value)) return null;
  return value;
}

export const putCloudBackup = createServerFn({ method: "POST" })
  .validator((input: { id: string; iv: string; salt: string; payload: string }) => {
    if (!input || typeof input.id !== "string" || !/^n-\d{10,16}$/.test(input.id)) {
      throw new Error("Copia no válida.");
    }
    const iv = cleanPiece(input.iv, 80);
    const salt = cleanPiece(input.salt, 80);
    const payload = cleanPiece(input.payload, 500_000);
    if (!iv || !salt || !payload) throw new Error("Copia no válida.");
    return { id: input.id, iv, salt, payload };
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    await sql`insert into cloud_backup (id, iv, salt, payload) values (${data.id}, ${data.iv}, ${data.salt}, ${data.payload}) on conflict (id) do nothing`;
    return { ok: true as const };
  });

export const listCloudBackups = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  return sql<CloudRow>`select id, created_at::text as created_at from cloud_backup order by created_at desc limit 16`;
});

export const getCloudBackup = createServerFn({ method: "GET" })
  .validator((id: string) => {
    if (typeof id !== "string" || !/^n-\d{10,16}$/.test(id)) throw new Error("Copia no válida.");
    return id;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<CloudPayload>`select iv, salt, payload from cloud_backup where id = ${data} limit 1`;
    return rows[0] ?? null;
  });
