// Apaga as fotos dos cortes com mais de 24 horas (bucket gestao-fotos).
// Chamada de hora em hora pelo pg_cron. Só apaga fotos antigas, então não precisa de login.
import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "gestao-fotos";
const MAX_MS = 24 * 60 * 60 * 1000;

Deno.serve(async () => {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, key, { auth: { persistSession: false } });
  const st = sb.storage.from(BUCKET);
  const cutoff = Date.now() - MAX_MS;
  const old: string[] = [];
  const listAll = async (prefix: string) => {
    const out: { name: string; id: string | null; created_at: string | null }[] = [];
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await st.list(prefix, { limit: 1000, offset });
      if (error) throw error;
      out.push(...(data || []));
      if (!data || data.length < 1000) break;
    }
    return out;
  };
  try {
    for (const team of await listAll("")) {
      if (team.id) continue; // só pastas
      for (const day of await listAll(team.name)) {
        if (day.id) continue;
        const prefix = `${team.name}/${day.name}`;
        for (const f of await listAll(prefix)) {
          if (f.id && f.created_at && new Date(f.created_at).getTime() < cutoff) old.push(`${prefix}/${f.name}`);
        }
      }
    }
    for (let i = 0; i < old.length; i += 100) {
      const { error } = await st.remove(old.slice(i, i + 100));
      if (error) throw error;
    }
    return Response.json({ ok: true, apagadas: old.length });
  } catch (e) {
    return Response.json({ ok: false, erro: String((e as Error).message || e), apagadas: 0 }, { status: 500 });
  }
});
