import Link from "next/link";
import { requestResetAction } from "../actions";
import { emailConfigured } from "@/lib/email";

// Esqueci minha senha: manda o link para o e-mail da conta.
export default async function EsqueciPage({ searchParams }: { searchParams: Promise<{ enviado?: string }> }) {
  const { enviado } = await searchParams;
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold">Esqueci minha senha</h1>
      {enviado ? (
        <p className="mt-4 rounded-md bg-ink/5 p-3 text-sm">
          Se este e-mail tiver uma conta, enviamos o link para criar uma nova senha. Confira também a caixa de spam.
        </p>
      ) : (
        <form action={requestResetAction} className="mt-6 space-y-3 rounded-xl border border-line bg-surface p-5">
          <label className="block text-sm">
            E-mail da conta
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-1 w-full rounded-md border border-line bg-bg px-3 py-2"
            />
          </label>
          {!emailConfigured() && <p className="text-xs text-critical">O envio de e-mail ainda não está configurado no servidor.</p>}
          <button className="w-full rounded-md bg-accent px-3 py-2 font-medium text-white">Enviar link</button>
        </form>
      )}
      <Link href="/login" className="mt-4 text-center text-sm text-ink-2">
        Voltar para o login
      </Link>
    </main>
  );
}
