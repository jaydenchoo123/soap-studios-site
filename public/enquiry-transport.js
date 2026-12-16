export async function submitEnquiry(data, config, fetcher = globalThis.fetch) {
  if (!config.submissionEnabled) return { simulated: true };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetcher(config.endpoint, {
      method: 'POST', body: data,
      headers: { Accept: 'application/json' }, signal: controller.signal
    });
    if (!response.ok) throw new Error('Submission was not accepted');
    return { simulated: false };
  } finally { clearTimeout(timeout); }
}
