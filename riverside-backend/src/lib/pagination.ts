import type { PostgrestError } from "@supabase/supabase-js";

/**
 * Contract pagination: `page` is 1-based and `page_size` is capped so a client
 * cannot ask for the whole table in one response.
 */
export function pagination(query: Record<string, unknown>) {
  const page = Math.max(1, parseInt(String(query.page ?? "1"), 10) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, parseInt(String(query.page_size ?? "10"), 10) || 10),
  );
  return { page, pageSize, offset: (page - 1) * pageSize };
}

const DB_PAGE_SIZE = 1000;

/**
 * PostgREST silently caps a select at 1000 rows. Reports need every row in the
 * window, so page until a short page arrives instead of truncating totals and
 * CSV exports. `query` is a Supabase builder with filters/order already set.
 */
export async function fetchAllRows<T>(
  query: any,
): Promise<{ data: T[]; error: PostgrestError | null }> {
  const rows: T[] = [];

  for (let offset = 0; ; offset += DB_PAGE_SIZE) {
    const { data, error } = await query.range(
      offset,
      offset + DB_PAGE_SIZE - 1,
    );
    if (error) return { data: [], error };

    const batch = (data ?? []) as T[];
    rows.push(...batch);
    if (batch.length < DB_PAGE_SIZE) return { data: rows, error: null };
  }
}