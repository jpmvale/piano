// Conversa com o servidor (pasta transcriber/). O app é aberto, sem login; os cookies
// seguem junto só para o admin que ainda tenha sessão poder renomear e apagar músicas.

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let r: Response;
  try {
    r = await fetch(path, { credentials: 'same-origin', ...init });
  } catch {
    throw new Error('Sem conexão com o servidor.');
  }
  if (!r.ok) {
    const body = await r.json().catch(() => null) as { detail?: unknown } | null;
    throw new Error(typeof body?.detail === 'string' ? body.detail
      : r.status === 502 || r.status === 404 ? 'O servidor não está no ar agora.'
      : 'O servidor respondeu com erro.');
  }
  return (r.headers.get('content-type')?.includes('json') ? r.json() : r.arrayBuffer()) as Promise<T>;
}

export const json = (method: string, body: unknown): RequestInit =>
  ({ method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
