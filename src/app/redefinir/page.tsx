import { resetPasswordAction } from "../actions";
import { PASSWORD_MIN } from "@/lib/analytics/security";

// Nova senha, com o token que veio no e-mail.
export default async function RedefinirPage({ searchParams }: { searchParams: Promise<{ token?: string; erro?: string }> }) {
  const { token, erro } = await searchParams;
  if (!token) {
    return (
      <main className="mx-auto max-w-sm px-4 py-16">
        <p className="rounded-md bg-critical/10 p-3 text-sm text-critical">Link inválido. Peça um novo em &ldquo;Esqueci minha senha&rdquo;.</p>
      </main>
    );
  }
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold">Nova senha</h1>
      {erro && <p className="mt-4 rounded-md bg-critical/10 p-3 text-sm text-critical">{erro}</p>}
      <form action={resetPasswordAction} className="mt-6 space-y-3 rounded-xl border border-line bg-surface p-5">
        <input type="hidden" name="token" value={token} />
        <label className="block text-sm">
          Nova senha
          <input
            name="newPassword"
            type="password"
            required
            minLength={PASSWORD_MIN}
            autoComplete="new-password"
            className="mt-1 w-full rounded-md border border-line bg-bg px-3 py-2"
          />
          <span className="mt-1 block text-xs text-muted">
            Pelo menos {PASSWORD_MIN} caracteres, com letra, número e caractere especial.
          </span>
        </label>
        <label className="block text-sm">
          Confirme a nova senha
          <input
            name="confirmPassword"
            type="password"
            required
            minLength={PASSWORD_MIN}
            autoComplete="new-password"
            className="mt-1 w-full rounded-md border border-line bg-bg px-3 py-2"
          />
        </label>
        <button className="w-full rounded-md bg-accent px-3 py-2 font-medium text-white">Salvar nova senha</button>
      </form>
    </main>
  );
}
