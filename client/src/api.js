export async function api(path, { body, ...options } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });

  // An expired session sends the user back to the login page.
  if (res.status === 401 && token) {
    localStorage.removeItem('token');
    window.location.reload();
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error(data?.error ?? 'Cannot reach the server. Check that it is running.');
  }
  return data;
}
