export async function reframe(input) {
  const res = await fetch('/api/reframe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    if (res.status === 429) {
      throw new Error('Too many requests. Try again in a bit.')
    }
    throw new Error(data.error || 'Something went wrong.')
  }

  return res.json()
}
