const ALLOWED_ORIGINS = new Set([
  "https://ravi1421patel.github.io",
  "http://localhost:3000",
]);

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function corsHeaders(origin) {
  const headers = { Vary: "Origin" };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, GET, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return headers;
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...corsHeaders(origin) },
  });
}

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      if (!cors["Access-Control-Allow-Origin"]) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "Atlanta Infotech contact API" }, 200, origin);
    }

    if (request.method === "GET" && url.pathname === "/admin/export") {
      const auth = request.headers.get("Authorization") || "";
      if (!env.EXPORT_TOKEN || auth !== `Bearer ${env.EXPORT_TOKEN}`) {
        return json({ error: "Unauthorized" }, 401, origin);
      }
      const { results } = await env.DB.prepare(
        "SELECT id, name, work_email, phone, company, service, project_description, created_at, updated_at FROM contact_leads ORDER BY id ASC"
      ).all();
      return new Response(JSON.stringify(results || [], null, 2), {
        status: 200,
        headers: {
          ...cors,
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition": 'attachment; filename="contact-leads.json"',
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    if (request.method !== "POST" || url.pathname !== "/api/contact-leads") {
      return json({ error: "Not found" }, 404, origin);
    }
    if (!cors["Access-Control-Allow-Origin"]) {
      return json({ error: "Origin not allowed" }, 403, origin);
    }
    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > 12000) {
      return json({ error: "Submission is too large" }, 413, origin);
    }

    let input;
    try {
      input = await request.json();
    } catch {
      return json({ error: "Invalid JSON request" }, 400, origin);
    }

    const lead = {
      name: clean(input?.name, 120),
      work_email: clean(input?.work_email, 254).toLowerCase(),
      phone: clean(input?.phone, 40),
      company: clean(input?.company, 160),
      service: clean(input?.service, 100),
      project_description: clean(input?.project_description, 5000),
    };

    if (!lead.name || !lead.work_email || !lead.service) {
      return json({ error: "Name, work email and service are required" }, 400, origin);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.work_email)) {
      return json({ error: "Please provide a valid work email" }, 400, origin);
    }

    const now = new Date().toISOString();
    const inserted = await env.DB.prepare(
      `INSERT OR IGNORE INTO contact_leads
       (name, work_email, phone, company, service, project_description, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       RETURNING id`
    ).bind(
      lead.name,
      lead.work_email,
      lead.phone,
      lead.company,
      lead.service,
      lead.project_description,
      now,
      now
    ).first();

    if (!inserted) {
      return json({ error: "This exact enquiry has already been submitted." }, 409, origin);
    }

    return json({ ok: true, id: inserted.id }, 201, origin);
  },
};
