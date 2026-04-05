export async function sendMessageToServer(message: string) {
  const base = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  const url = `${base}/chat`;

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });

  if (!resp.ok) {
    const body = await resp.json().catch(() => ({}));
    throw new Error(body?.error || `Request failed with status ${resp.status}`);
  }

  const data = await resp.json();
  if (!data.ok) throw new Error(data?.error || 'Unknown server error');
  return data.reply;
}
