async function boot() {
  const origin = import.meta.env.VITE_OWNER_ORIGIN;
  if (origin?.startsWith('https://')) {
    try {
      const response = await fetch(new URL('/public', origin), {
        credentials: 'omit', signal: AbortSignal.timeout(4000),
      });
      if (response.ok) globalThis.__hubPublished = await response.json();
    } catch {
      // The static snapshot remains available when the service is offline.
    }
  }
  await import('./main.jsx');
}

boot().catch(error => {
  const loading = document.getElementById('hub-loading');
  if (loading) loading.textContent = 'Something went wrong. Refresh this page to try again.';
  console.error(error);
});
