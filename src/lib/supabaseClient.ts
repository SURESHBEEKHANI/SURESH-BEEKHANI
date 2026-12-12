import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

type MockRow = Record<string, unknown>;

function createMockSupabaseClient(): SupabaseClient {
  console.warn('[AI Studio] Supabase env vars missing — using in-memory mock client');
  const tables = new Map<string, MockRow[]>();

  const getTable = (name: string): MockRow[] => {
    if (!tables.has(name)) {
      tables.set(name, []);
    }
    return tables.get(name)!;
  };

  const createQueryBuilder = (tableName: string) => {
    let operation: 'select' | 'insert' | 'update' | 'delete' = 'select';
    let payload: MockRow | MockRow[] | null = null;
    const filters: Array<(row: MockRow) => boolean> = [];
    let orderKey: string | null = null;
    let orderAsc = true;
    let maxRows: number | null = null;
    let expectSingle: 'single' | 'maybeSingle' | null = null;

    const execute = async (): Promise<{ data: unknown; error: null }> => {
      const rows = getTable(tableName);

      if (operation === 'insert') {
        const items = Array.isArray(payload) ? payload : payload ? [payload] : [];
        const inserted = items.map((item, idx) => ({
          id: item.id ?? `${Date.now()}-${idx}`,
          created_at: item.created_at ?? new Date().toISOString(),
          ...item,
        }));
        rows.push(...inserted);
        if (expectSingle === 'single' || expectSingle === 'maybeSingle') {
          return { data: inserted[0] ?? null, error: null };
        }
        return { data: inserted, error: null };
      }

      if (operation === 'update') {
        const patch = (Array.isArray(payload) ? payload[0] : payload) ?? {};
        const updated: MockRow[] = [];
        for (let i = 0; i < rows.length; i++) {
          if (filters.every((fn) => fn(rows[i]))) {
            rows[i] = { ...rows[i], ...patch };
            updated.push(rows[i]);
          }
        }
        if (expectSingle === 'single' || expectSingle === 'maybeSingle') {
          return { data: updated[0] ?? null, error: null };
        }
        return { data: updated, error: null };
      }

      if (operation === 'delete') {
        const removed: MockRow[] = [];
        const kept: MockRow[] = [];
        for (const row of rows) {
          if (filters.every((fn) => fn(row))) {
            removed.push(row);
          } else {
            kept.push(row);
          }
        }
        tables.set(tableName, kept);
        if (expectSingle === 'single' || expectSingle === 'maybeSingle') {
          return { data: removed[0] ?? null, error: null };
        }
        return { data: removed, error: null };
      }

      let result = rows.filter((row) => filters.every((fn) => fn(row)));
      if (orderKey) {
        const key = orderKey;
        result = [...result].sort((a, b) => {
          const av = String(a[key] ?? '');
          const bv = String(b[key] ?? '');
          return orderAsc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
      }
      if (typeof maxRows === 'number') {
        result = result.slice(0, maxRows);
      }
      if (expectSingle === 'single' || expectSingle === 'maybeSingle') {
        return { data: result[0] ?? null, error: null };
      }
      return { data: result, error: null };
    };

    const builder: Record<string, unknown> = {
      select: () => builder,
      insert: (data: MockRow | MockRow[]) => {
        operation = 'insert';
        payload = data;
        return builder;
      },
      update: (data: MockRow) => {
        operation = 'update';
        payload = data;
        return builder;
      },
      delete: () => {
        operation = 'delete';
        return builder;
      },
      eq: (col: string, val: unknown) => {
        filters.push((row) => row[col] === val);
        return builder;
      },
      or: () => builder,
      order: (col: string, opts?: { ascending?: boolean }) => {
        orderKey = col;
        orderAsc = opts?.ascending ?? true;
        return builder;
      },
      limit: (count: number) => {
        maxRows = count;
        return builder;
      },
      single: () => {
        expectSingle = 'single';
        return execute();
      },
      maybeSingle: () => {
        expectSingle = 'maybeSingle';
        return execute();
      },
      then: (
        onFulfilled?: (value: { data: unknown; error: null }) => unknown,
        onRejected?: (reason: unknown) => unknown
      ) => execute().then(onFulfilled, onRejected),
    };

    return builder;
  };

  const mockClient = {
    from: (table: string) => createQueryBuilder(table),
    rpc: async () => ({ data: null, error: null }),
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
      signUp: async () => ({
        data: { user: null, session: null },
        error: { message: 'Supabase is not configured in this environment.' },
      }),
      signInWithPassword: async () => ({
        data: { user: null, session: null },
        error: { message: 'Supabase is not configured in this environment.' },
      }),
      signOut: async () => ({ error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
    },
    storage: {
      from: () => ({
        upload: async () => ({
          data: null,
          error: { message: 'Supabase storage is not configured in this environment.' },
        }),
        getPublicUrl: (path: string) => ({ data: { publicUrl: path } }),
        remove: async () => ({ data: null, error: null }),
      }),
    },
  };

  return mockClient as unknown as SupabaseClient;
}

export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabaseClient();
