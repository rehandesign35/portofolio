const metricsUrl = "https://vapi-solar-webhook.vercel.app/api/dashboard-metrics";
const headers = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const response = await fetch(metricsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });

    if (response.ok) {
      const metrics = await response.json();
      const count = metrics?.total_calls;
      if (Number.isSafeInteger(count) && count >= 0) {
        return Response.json({ count }, { headers });
      }
    }
  } catch {
    // The portfolio card keeps its published snapshot when live metrics are unavailable.
  }

  return Response.json({ error: "Live call count unavailable." }, { status: 503, headers });
}
