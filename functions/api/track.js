const ALLOWED_EVENT_TYPES = new Set([
  "pageview",
  "doc_search",
  "search_select",
  "terminal_cmd",
  "assistant_question",
  "outbound_click"
]);

function truncate(value, maxLen = 500) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

/**
 * Persist a visitor or search event to Cloudflare D1 (`env.DB`).
 */
export async function logEvent(env, request, payload = {}) {
  if (!env || !env.DB) return false;

  const eventType = truncate(payload.event_type, 40);
  if (!ALLOWED_EVENT_TYPES.has(eventType)) return false;

  const cf = request.cf || {};
  const path = truncate(payload.path, 256);
  const query = truncate(payload.query, 500);
  const meta = truncate(payload.meta, 1000);
  const referrer = truncate(
    payload.referrer || request.headers.get("referer") || "",
    512
  );
  const utmSource = truncate(payload.utm_source, 120);
  const utmMedium = truncate(payload.utm_medium, 120);
  const utmCampaign = truncate(payload.utm_campaign, 120);
  const country = truncate(
    cf.country || request.headers.get("cf-ipcountry") || "",
    16
  );
  const city = truncate(cf.city || "", 120);
  const region = truncate(cf.region || "", 120);
  const timezone = truncate(cf.timezone || "", 80);
  const asnOrg = truncate(cf.asOrganization || "", 160);
  const userAgent = truncate(request.headers.get("user-agent") || "", 300);
  const visitorId = truncate(payload.visitor_id, 64);

  try {
    await env.DB.prepare(
      `INSERT INTO events (
        event_type, path, query, meta, referrer,
        utm_source, utm_medium, utm_campaign,
        country, city, region, timezone, asn_org,
        user_agent, visitor_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        eventType,
        path,
        query,
        meta,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        country,
        city,
        region,
        timezone,
        asnOrg,
        userAgent,
        visitorId
      )
      .run();
    return true;
  } catch (err) {
    console.error("D1 analytics insert failed:", err);
    return false;
  }
}

export async function onRequest(context) {
  const { request, env } = context;

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }

  try {
    const raw = await request.text();
    if (!raw || raw.length > 8192) {
      return new Response(
        JSON.stringify({ error: "Invalid payload" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        }
      );
    }

    const payload = JSON.parse(raw);
    if (!payload || !ALLOWED_EVENT_TYPES.has(payload.event_type)) {
      return new Response(
        JSON.stringify({ error: "Unsupported event_type" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        }
      );
    }

    await logEvent(env, request, payload);

    return new Response(
      JSON.stringify({ ok: true }),
      {
        status: 202,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  } catch (err) {
    console.error("Track endpoint error:", err);
    return new Response(
      JSON.stringify({ error: "Bad request" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }
}
