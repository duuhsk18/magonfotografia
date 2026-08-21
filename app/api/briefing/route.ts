import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * POST /api/briefing
 * Salva respostas do formulário de briefing no Supabase.
 * Tabela: briefings (criar se não existir)
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nome, negocio, momento, sonho, horario } = body;

    if (!nome || !negocio) {
      return NextResponse.json({ error: "Nome e negócio são obrigatórios" }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    // Se Supabase não está configurado, salva em fallback (arquivo local via log)
    if (!supabaseUrl || !supabaseServiceKey) {
      console.log("[BRIEFING RECEBIDO]", JSON.stringify({ nome, negocio, momento, sonho, horario, created_at: new Date().toISOString() }));
      return NextResponse.json({ ok: true, saved: "log" });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { error } = await supabase.from("briefings").insert({
      nome,
      negocio,
      momento,
      sonho,
      horario,
      created_at: new Date().toISOString(),
    });

    if (error) {
      // Se tabela não existe, tenta criar e inserir novamente
      if (error.code === "42P01") {
        // Tabela não existe — vamos criar via SQL
        await supabase.rpc("exec_sql", {
          sql: `CREATE TABLE IF NOT EXISTS briefings (
            id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
            nome text NOT NULL,
            negocio text NOT NULL,
            momento text,
            sonho text,
            horario text,
            created_at timestamptz DEFAULT now()
          );`,
        });
        // Retry insert
        const { error: retryError } = await supabase.from("briefings").insert({
          nome, negocio, momento, sonho, horario, created_at: new Date().toISOString(),
        });
        if (retryError) {
          console.error("[BRIEFING ERROR]", retryError);
          // Fallback: salva no log mesmo
          console.log("[BRIEFING FALLBACK]", JSON.stringify({ nome, negocio, momento, sonho, horario }));
          return NextResponse.json({ ok: true, saved: "log-fallback" });
        }
      } else {
        console.error("[BRIEFING ERROR]", error);
        console.log("[BRIEFING FALLBACK]", JSON.stringify({ nome, negocio, momento, sonho, horario }));
        return NextResponse.json({ ok: true, saved: "log-fallback" });
      }
    }

    return NextResponse.json({ ok: true, saved: "supabase" });
  } catch (err) {
    console.error("[BRIEFING CRASH]", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
