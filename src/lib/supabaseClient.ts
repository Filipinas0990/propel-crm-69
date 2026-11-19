import { createClient, SupabaseClient } from "@supabase/supabase-js";

let instance: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient {
    if (instance) return instance;

    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!url || !key) {
        // Sem as variáveis o createClient lança erro e o site inteiro fica em branco.
        // Com o fallback o site renderiza; só os formulários falham ao salvar.
        console.error("[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY não definidas — leads não serão salvos. Crie o arquivo .env.");
    }

    instance = createClient(url || "http://supabase-nao-configurado.invalid", key || "missing-anon-key");

    return instance;
}

export const supabase = getSupabaseClient();
