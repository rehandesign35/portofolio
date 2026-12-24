const metricsUrl = "https://vapi-solar-webhook.vercel.app/api/dashboard-metrics";
const headers = { "Cache-Control": "no-store" };

function isRate(value: unknown): value is number {
  return typeof value === "number" && value >= 0 && value <= 1;
}

export async function GET() {
  try {
    const response = await fetch(metricsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });

    if (response.ok) {
      const metrics = await response.json();
      const count = metrics?.total_calls;
      const qualificationRate = metrics?.qualified_rate;
      const bookingRate = metrics?.booking_rate;
      const averageDurationSeconds = metrics?.avg_duration_seconds;
      if (
        Number.isSafeInteger(count) && count >= 0 &&
        isRate(qualificationRate) &&
        isRate(bookingRate) &&
        (averageDurationSeconds === null ||
          (Number.isSafeInteger(averageDurationSeconds) && averageDurationSeconds >= 0))
      ) {
        return Response.json(
          { count, qualificationRate, bookingRate, averageDurationSeconds },
          { headers },
        );
      }
    }
  } catch {
    // The portfolio card keeps its dated snapshot when live metrics are unavailable.
  }

  return Response.json({ error: "Live call metrics unavailable." }, { status: 503, headers });
}
